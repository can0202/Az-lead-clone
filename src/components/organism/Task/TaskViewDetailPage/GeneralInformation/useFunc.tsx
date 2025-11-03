import { AppState } from '@auth0/auth0-react';
import { debounce } from 'lodash';
import { useCallback, useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';

import { onUpdateTaskField } from 'redux/actions/Task';
import { pageSize } from 'shared/constants/AppConst';
import { UpdateFieldTaskAction } from 'shared/constants/AppVariables';
import ArrayHelper from 'utils/ArrayHelper';
import { createImageJson } from 'utils/FileHelper';
import {
  getInventoryOptionsByValues,
  getOptionsByValues,
} from 'utils/ObjectHelper';

const useGeneralInformation = (
  detailInfo: any,
  setHasAction?: (data: boolean) => void,
  itemsBreadcrumb?: Array<any>,
  setItemsBreadcrumb?: (data: Array<any>) => void,
) => {
  const dispatch = useDispatch();
  const { categories } = useSelector<AppState, AppState['category']>(
    ({ category }) => category,
  );
  const [taskName, setTaskName] = useState<string>('');
  const [workflowValue, setWorkflowValue] = useState<any>([]);
  const [progress, setProgress] = useState<number>(0);

  const [jobTypeValue, setJobTypeValue] = useState<any>();

  const [priorityValue, setPriorityValue] = useState<any>();
  const [priorityOptions, setPriorityOptions] = useState<any>([]);

  const [parentTaskValue, setParentTaskValue] = useState<any>();

  const [relatedCustomersValues, setRelatedCustomersValues] = useState<any>([]);

  const [relatedInventoriesValues, setRelatedInventoriesValues] = useState<any>(
    [],
  );
  const [startDateValue, setStartDateValue] = useState<any>();
  const [endDateValue, setEndDateValue] = useState<any>();

  const [fileAttachments, setFileAttachments] = useState<any>([]);

  const [jobTypeSearchParams, setJobTypeSearchParams] = useState({
    page: 1,
    pageSize: pageSize.LOAD_MORE,
    isAlphabet: true,
    isLoadMore: true,
    viewMode: true,
  });

  const [parentTaskSearchParams, setParentTaskSearchParams] = useState({
    page: 1,
    pageSize: pageSize.LOAD_MORE,
    searchText: '',
    projectCode: '',
    taskCode: '',
    viewMode: false,
    isAlphabet: true,
    isLoadMore: true,
  });

  const [inventoriesSearchParams, setInventoriesSearchParams] = useState({
    page: 1,
    pageSize: pageSize.LOAD_MORE,
    searchText: '',
    isLoadMore: true,
    isAlphabet: true,
  });

  const [customersSearchParams, setCustomersSearchParams] = useState({
    page: 1,
    pageSize: pageSize.LOAD_MORE,
    searchText: '',
    isLoadMore: true,
    isAlphabet: true,
  });

  const [workflowSearchParams, setWorkflowSearchParams] = useState({
    page: 1,
    pageSize: pageSize.LOAD_MORE,
    searchText: '',
    viewMode: true,
    projectCode: '',
    isAlphabet: true,
    isLoadMore: true,
  });
  useEffect(() => {
    if (!detailInfo) return;
    const parentTaskValue = detailInfo?.parent
      ? [
          {
            label: detailInfo?.parent?.name,
            value: detailInfo?.parent?.code,
          },
        ]
      : [];
    setParentTaskValue(parentTaskValue);
    setTaskName(detailInfo?.name ? detailInfo?.name : '');
    setProgress(detailInfo?.progress ? detailInfo?.progress : 0);
    const workflows = detailInfo?.workflowStatus
      ? [
          {
            label: detailInfo?.workflowStatus?.name,
            value: detailInfo?.workflowStatus?.code,
          },
        ]
      : [];
    setWorkflowValue(workflows);

    const jobTypes = detailInfo?.jobType
      ? [
          {
            label: detailInfo?.jobType?.name,
            value: detailInfo?.jobType?.code,
          },
        ]
      : [];
    setJobTypeValue(jobTypes);

    const priorities = detailInfo?.priority
      ? [
          {
            label: detailInfo?.priority?.name,
            value: detailInfo?.priority?.code,
          },
        ]
      : [];
    setPriorityValue(priorities);
    setStartDateValue(detailInfo?.startDate);
    setEndDateValue(detailInfo?.endDate);

    const customers = detailInfo?.customers ?? [];
    const customerValues: Array<any> = getOptionsByValues(customers);
    setRelatedCustomersValues(customerValues);

    const inventories = detailInfo?.inventories ?? [];
    const inventoriesValues: Array<any> =
      getInventoryOptionsByValues(inventories);
    setRelatedInventoriesValues(inventoriesValues);

    const fileAttachments: Array<any> = [];
    const fileAttachmentsAPI: Array<any> = detailInfo?.fileAttachments ?? [];
    fileAttachmentsAPI?.map((file: any) => {
      const { id, url, fileName, extention, type } = file;
      const newFile =
        createImageJson(id, url, fileName, extention, type) ?? null;
      fileAttachments?.push(newFile);
    });
    setFileAttachments(fileAttachments);
  }, [detailInfo]);

  useEffect(() => {
    const fetchPriorityOptions = async () => {
      const priorityStatusShopCat: Array<any> = [];
      categories?.priorityStatusShopCat?.map((item: any) =>
        priorityStatusShopCat.push({
          label: item?.name,
          value: item?.code,
          color: item?.color,
        }),
      );
      setPriorityOptions(priorityStatusShopCat);
    };
    fetchPriorityOptions();
  }, []);

  const handleCompleteChangeProgress = useCallback(
    debounce((value) => {
      const taskCode = detailInfo?.code;
      if (!taskCode) {
        return;
      }
      const fieldValue = value;
      const fieldKey = UpdateFieldTaskAction.PROGRESS;
      handleUpdateTaskField(fieldValue, fieldKey, taskCode);
    }, 100),
    [detailInfo],
  );

  const handleUpdateTaskField = async (
    fieldValue: any,
    fieldKey: UpdateFieldTaskAction,
    taskCode: string,
  ) => {
    const reqParams = {
      code: taskCode ?? detailInfo?.code,
      fieldKey: fieldKey,
      fieldValue: fieldValue,
    };
    const res: any = await dispatch(onUpdateTaskField(reqParams));
    if (
      itemsBreadcrumb?.length > 1 &&
      res &&
      fieldKey == UpdateFieldTaskAction.NAME
    ) {
      const newBreadcrumb: Array<any> = itemsBreadcrumb?.slice(0, -1);
      const breadcrumb = {
        title: <span>{fieldValue}</span>,
      };
      newBreadcrumb?.push(breadcrumb);
      setItemsBreadcrumb(newBreadcrumb);
    }
    setHasAction?.(true);
    return res;
  };

  const handleSaveInlineSelect = async (
    values: Array<any>,
    currValues: Array<any>,
    fieldKey: UpdateFieldTaskAction,
    isMulti?: boolean,
  ) => {
    if (ArrayHelper.CheckEqualFirstValue(values, currValues)) return;
    let fieldValue;
    if (isMulti) {
      fieldValue = values?.map((item) => {
        return { code: item.value };
      });
    } else {
      fieldValue = values && values[0] ? { code: values[0].value } : null;
    }

    const taskCode = detailInfo?.code;
    const res: any = await handleUpdateTaskField(
      fieldValue,
      fieldKey,
      taskCode,
    );
    return res;
  };

  return {
    taskName,
    setTaskName,
    workflowValue,
    setWorkflowValue,

    progress,
    setProgress,
    handleCompleteChangeProgress,
    handleUpdateTaskField,

    // job type
    jobTypeValue,
    setJobTypeValue,

    // priority
    priorityValue,
    setPriorityValue,
    priorityOptions,

    parentTaskValue,
    setParentTaskValue,

    // related customers
    relatedCustomersValues,
    setRelatedCustomersValues,

    // related inventories
    relatedInventoriesValues,
    setRelatedInventoriesValues,

    startDateValue,
    setStartDateValue,
    endDateValue,
    setEndDateValue,

    parentTaskSearchParams,
    setParentTaskSearchParams,

    inventoriesSearchParams,
    setInventoriesSearchParams,

    customersSearchParams,
    setCustomersSearchParams,

    workflowSearchParams,
    setWorkflowSearchParams,

    jobTypeSearchParams,
    setJobTypeSearchParams,

    handleSaveInlineSelect,

    fileAttachments,
    setFileAttachments,
  };
};
export default useGeneralInformation;

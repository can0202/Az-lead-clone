import { AppState } from '@auth0/auth0-react';
import { FormInstance } from 'antd';
import dayjs from 'dayjs';
import {
  Dispatch,
  SetStateAction,
  useCallback,
  useEffect,
  useState,
} from 'react';
import { useDispatch, useSelector } from 'react-redux';

import { onUploadFile } from 'redux/actions/UploadCommon';
import { onSearchWorkflowDetail } from 'redux/actions/Workflow';
import { pageSize } from 'shared/constants/AppConst';
import { AttachmentType } from 'shared/constants/AppVariables';
import { createImageJson } from 'utils/FileHelper';
import {
  getInventoryOptionsByValues,
  GetOptionByCodeName,
  getOptionsByValues,
} from 'utils/ObjectHelper';

const useGeneral = (
  form: FormInstance,
  taskDetail: any,
  info: any,
  projectCode: string,
  setProjectCode: (projectCode: string) => void,
  fileAttachments: Array<any>,
  setFileAttachments: Dispatch<SetStateAction<any>>,
  setIsChecked: (isChecked: boolean) => void,
) => {
  const dispatch = useDispatch();
  const { categories } = useSelector<AppState, AppState['category']>(
    ({ category }) => category,
  );
  const [projectSearchParams, setProjectSearchParams] = useState({
    page: 1,
    pageSize: pageSize.LOAD_MORE,
    status: [],
    isJoined: true,
    isLoadMore: true,
    isAlphabet: true,
    viewMode: true,
  });
  const [isAddSubTask, setIsAddSubTask] = useState(false);
  const [initProject, setInitProject] = useState([]);
  const [initParentTask, setInitParentTask] = useState([]);
  const [initJobType, setInitJobType] = useState([]);
  const [initInventories, setInitInventories] = useState([]);
  const [initWorkflow, setInitWorkflow] = useState<any>([]);
  const [priorityOptions, setPriorityOptions] = useState<any>([]);
  const [description, setDescription] = useState<string>('');
  const [disabled, setDisabled] = useState<boolean>(true);
  const [inventoriesSearchParams, setInventoriesSearchParams] = useState({
    page: 1,
    pageSize: pageSize.LOAD_MORE,
    isLoadMore: true,
    isAlphabet: true,
  });
  const [parentTaskSearchParams, setParentTaskSearchParams] = useState({
    page: 1,
    pageSize: pageSize.DEFAULT,
    projectCode: '',
    isLoadMore: true,
    isAlphabet: true,
    viewMode: false,
  });

  const [relatedCustomersSearchParams, setRelatedCustomersSearchParams] =
    useState<any>({
      page: 1,
      pageSize: pageSize.DEFAULT,
      isLoadMore: true,
      isAlphabet: true,
    });

  const [initCustomersOptions, setInitCustomersOptions] = useState<Array<any>>(
    [],
  );

  const [workflowSearchParams, setWorkflowSearchParams] = useState({
    page: 1,
    pageSize: pageSize.DEFAULT,
    projectCode: '',
    isLoadMore: true,
    viewMode: true,
  });

  const [loading, setLoading] = useState<boolean>(false);

  useEffect(() => {
    const { lanesInfo } = info;
    if (!lanesInfo) return;
    const {
      project,
      workflowStatusValue,
      parentTask,
      isAddSubTask,
      customers = [],
      inventories = [],
    } = lanesInfo;
    const projectCode = project?.value;
    const parentTaskCode = parentTask?.value;
    const projectOption =
      project?.value && project?.label
        ? [{ label: project?.label, value: project?.value }]
        : [];
    const parentTaskOption =
      parentTask?.value && parentTask.label
        ? [{ label: parentTask.label, value: parentTask.value }]
        : [];
    form.setFieldsValue({
      workflowStatus: workflowStatusValue,
      project: projectCode,
      parentTask: parentTaskCode,
      customers: customers?.map((item) => item?.value),
      inventories: inventories?.map((item) => item?.value),
    });
    setInitProject(projectOption);
    setInitParentTask(parentTaskOption);
    setProjectCode(projectCode);
    setDisabled(projectCode ? false : true);
    setInitCustomersOptions(customers);
    setInitInventories(inventories);
    handleSetInitWorkflow(projectCode, workflowStatusValue);
    setIsAddSubTask(isAddSubTask ? true : false);
  }, [info]);

  useEffect(() => {
    const fetchPriorityOptions = async () => {
      const priorityStatusShopCat: Array<any> = [];
      categories?.priorityStatusShopCat?.map((item: any) =>
        priorityStatusShopCat.push({
          label: item?.name,
          value: item?.code,
        }),
      );
      setPriorityOptions(priorityStatusShopCat);
    };
    fetchPriorityOptions();
  }, [dispatch]);

  useEffect(() => {
    if (!taskDetail) return;
    const project = taskDetail?.project;
    const projectCode = project?.code;
    const workflowStatusValue = taskDetail?.workflowStatus?.code ?? '';
    setDisabled(projectCode ? false : true);
    setDescription(taskDetail?.description ?? '');
    setProjectCode(projectCode);
    setInitProject(GetOptionByCodeName(project));
    setInitWorkflow(GetOptionByCodeName(taskDetail?.workflowStatus));
    setInitParentTask(GetOptionByCodeName(taskDetail?.parent));
    setInitJobType(GetOptionByCodeName(taskDetail?.jobType));
    const customers: Array<any> = getOptionsByValues(
      taskDetail?.customers || [],
    );
    const inventories: Array<any> = getInventoryOptionsByValues(
      taskDetail?.inventories || [],
    );
    const startDate = taskDetail?.startDate ?? '';
    const endDate = taskDetail?.endDate ?? '';
    form.setFieldsValue({
      name: taskDetail?.name ?? '',
      project: projectCode,
      workflowStatus: workflowStatusValue,
      parentTask: taskDetail?.parent ? taskDetail?.parent?.code : null,
      startDate: startDate
        ? dayjs(startDate, 'HH:mm:ss DD/MM/YYYY')
        : undefined,
      endDate: endDate ? dayjs(endDate, 'HH:mm:ss DD/MM/YYYY') : undefined,
      progress: taskDetail?.progress,
      priority: taskDetail?.priority?.code,
      customers: customers?.map((item) => item.value),
      inventories: inventories?.map((item) => item.value),
      jobType: taskDetail?.jobType ? taskDetail?.jobType?.code : null,
      description: taskDetail?.description ?? '',
    });
    setInitInventories(inventories);
    setInitCustomersOptions(customers);
    handleSetInitWorkflow(projectCode, workflowStatusValue);
  }, [taskDetail]);

  const handleSetInitWorkflow = async (
    projectCode: string,
    workflowCode?: string,
  ) => {
    const searchParams = {
      page: 1,
      pageSize: 50,
      projectCode: projectCode,
    };
    const res: any = await dispatch(onSearchWorkflowDetail(searchParams));
    const workflowOptions: Array<any> = [];
    res?.elements?.map((item: any) => {
      workflowOptions.push({
        label: item?.name,
        value: item?.code,
      });
    });
    setInitWorkflow(workflowOptions);
    if (!workflowCode && workflowOptions.length > 0) {
      const firstValue = workflowOptions[0].value;
      form.setFieldsValue({ workflowStatus: firstValue });
    }
  };

  // Get job type
  const [jobTypeSearchParams, setJobTypeSearchParams] = useState({
    page: 1,
    pageSize: pageSize.DEFAULT,
    isAlphabet: true,
    viewMode: true,
  });

  const handleChangeProject = async (e) => {
    setProjectCode(e);
    setDisabled(!e);
    handleSetInitWorkflow(e);
    setIsChecked(false);
    form.setFieldsValue({
      parentTask: null,
      assignees: [],
      reporters: [],
      specialStaffInCharges: [],
      specialStaffInChargesExtra: [],
      checkbox: false,
    });
    setInitParentTask([]);
  };

  const handleChangeEditor = useCallback((value: any) => {
    form.setFieldsValue({ description: value });
    form.validateFields(['description']);
  }, []);

  const handleCustomRequest = async (options: any) => {
    setLoading(true);
    const { onSuccess, onError, file } = options;
    const type = AttachmentType.FILE_TASK;
    const res: any = await dispatch(onUploadFile(file, type));
    if (res) {
      const { id, url, fileName, extention, type } = res;
      const newFile =
        createImageJson(id, url, fileName, extention, type) ?? null;
      if (newFile) {
        setFileAttachments((prev: any) => [...prev, newFile]);
      }
      onSuccess('ok');
    } else {
      onError('error');
    }
    setLoading(false);
  };

  const handleRemoveFile = (file: any) => {
    const newFileList = fileAttachments.filter(
      (item: any) => item.uid !== file.uid,
    );
    setFileAttachments(newFileList);
  };

  useEffect(() => {
    if (projectCode) {
      setParentTaskSearchParams((prev) => ({
        ...prev,
        projectCode,
        taskCode: taskDetail?.code,
      }));
    }
  }, [projectCode]);

  return {
    isAddSubTask,
    initProject,
    initParentTask,
    initWorkflow,
    initJobType,
    initInventories,
    initCustomersOptions,

    projectSearchParams,
    setProjectSearchParams,
    priorityOptions,

    disabled,
    handleChangeProject,

    parentTaskSearchParams,
    setParentTaskSearchParams,

    inventoriesSearchParams,
    setInventoriesSearchParams,

    jobTypeSearchParams,
    setJobTypeSearchParams,

    description,
    setDescription,

    handleChangeEditor,
    relatedCustomersSearchParams,
    setRelatedCustomersSearchParams,

    workflowSearchParams,
    setWorkflowSearchParams,

    handleCustomRequest,
    handleRemoveFile,
    loading,
  };
};
export default useGeneral;

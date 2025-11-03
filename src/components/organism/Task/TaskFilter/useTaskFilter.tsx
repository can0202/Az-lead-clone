import { AppState } from '@auth0/auth0-react';
import { Form } from 'antd';
import { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';

import { onSearchWorkflowDetail } from 'redux/actions/Workflow';
import { pageSize } from 'shared/constants/AppConst';
import { EmployeeStatus } from 'shared/constants/AppStatus';
import { SelectOptionProps } from 'types/object';
import ObjectHelper, { getSelectAllOptionsByValues } from 'utils/ObjectHelper';

const useTaskFilter = (
  projectCode,
  handleChangeSearchParams: (params: any) => void,
) => {
  const { categories } = useSelector<AppState, AppState['category']>(
    ({ category }) => category,
  );
  const dispatch = useDispatch();
  const [form] = Form.useForm();

  const [statusOptions, setStatusOptions] = useState<Array<SelectOptionProps>>(
    [],
  );
  const initLabelValues = {
    assignees: false,
    reporters: false,
    customers: false,
  };
  // const [lableDisabled, setLableDisabled] = useState(initLabelValues);
  const [checkedValues, setCheckedValues] = useState(initLabelValues);
  const [draftCheckedValues, setDraftCheckedValues] = useState(initLabelValues);

  const [createBySearchParams, setCreateBySearchParams] = useState({
    page: 1,
    pageSize: pageSize.LOAD_MORE,
    status: [
      EmployeeStatus.ACTIVE,
      EmployeeStatus.ON_LEAVE,
      EmployeeStatus.MATERNITY_LEAVE,
      EmployeeStatus.SUSPENDED,
      EmployeeStatus.RETIREMENT,
      EmployeeStatus.QUIT,
    ],
    isLoadMore: true,
    isAlphabet: true,
    viewMode: true,
    includeNoneItem: true,
  });

  const [assigneesSearchParams, setAssigneesSearchParams] = useState<any>({
    page: 1,
    pageSize: pageSize.LOAD_MORE,
    status: [
      EmployeeStatus.ACTIVE,
      EmployeeStatus.ON_LEAVE,
      EmployeeStatus.MATERNITY_LEAVE,
      EmployeeStatus.SUSPENDED,
      EmployeeStatus.RETIREMENT,
      EmployeeStatus.QUIT,
    ],
    isLoadMore: true,
    isAlphabet: true,
    viewMode: true,
    includeNoneItem: true,
  });
  const [reportersSearchParams, setReportersSearchParams] = useState<any>({
    page: 1,
    pageSize: pageSize.LOAD_MORE,
    status: [
      EmployeeStatus.ACTIVE,
      EmployeeStatus.ON_LEAVE,
      EmployeeStatus.MATERNITY_LEAVE,
      EmployeeStatus.SUSPENDED,
      EmployeeStatus.RETIREMENT,
      EmployeeStatus.QUIT,
    ],
    isLoadMore: true,
    isAlphabet: true,
    viewMode: true,
    includeNoneItem: true,
  });

  const [jobTypeSearchParams, setJobTypeSearchParams] = useState({
    page: 1,
    pageSize: pageSize.LOAD_MORE,
    isAlphabet: true,
    isLoadMore: true,
    viewMode: true,
  });

  const [relatedCustomersSearchParams, setRelatedCustomersSearchParams] =
    useState<any>({
      page: 1,
      pageSize: pageSize.DEFAULT,
      isLoadMore: true,
      isAlphabet: true,
      viewMode: true,
    });

  const [openPop, setOpenPop] = useState(false);

  const initial: {
    searchText: string;
    status: string[];
    createdBy: string[];
    assignees: string[] | number;
    reporters: string[] | number;
    priorities: string[];
    jobTypes: string[];
    customers: string[] | number;
    stickies: string[];
  } = {
    searchText: '',
    status: [],
    createdBy: [],
    assignees: [],
    reporters: [],
    priorities: [],
    jobTypes: [],
    customers: [],
    stickies: [],
  };
  const [defaultValues, setDefaultValues] = useState(initial);
  const [currInitialValues, setCurrInitialValues] = useState<any>(initial);
  const [isNotication, setIsNotication] = useState<boolean>(false);

  useEffect(() => {
    if (openPop) {
      const dynamicFields = [
        'createdBy',
        'assignees',
        'reporters',
        'jobTypes',
        'customers',
      ];
      const initialValues = dynamicFields.reduce(
        (values, field) => {
          values[field] =
            currInitialValues?.[field] == -1
              ? []
              : (currInitialValues?.[field] || []).map((item: any) =>
                  item?.value?.toString(),
                );
          return values;
        },
        {
          searchText: currInitialValues?.searchText,
          priorities: currInitialValues?.priorities,
          stickies: currInitialValues?.stickies,
          status: currInitialValues?.status,
        },
      );
      form.setFieldsValue(initialValues);
      setDraftCheckedValues(checkedValues);
      setDefaultValues({
        ...currInitialValues,
        assignees: checkedValues?.assignees ? [] : currInitialValues?.assignees,
        reporters: checkedValues?.reporters ? [] : currInitialValues?.reporters,
        customers: checkedValues?.customers ? [] : currInitialValues?.customers,
      });
    }
  }, [openPop]);

  const fetchStatusOptions = async () => {
    const searchParams = {
      page: 1,
      pageSize: 100,
      projectCode: projectCode,
    };
    const res: any = await dispatch(onSearchWorkflowDetail(searchParams));
    const elements = res?.elements || [];
    const options: Array<any> = getSelectAllOptionsByValues(elements);
    setStatusOptions(options);
  };

  useEffect(() => {
    if (projectCode) {
      fetchStatusOptions();
    } else {
      form.setFieldsValue({
        status: [],
      });
      setCurrInitialValues((prev) => ({ ...prev, status: [] }));
    }
  }, [projectCode]);

  useEffect(() => {
    const isEmpty = ObjectHelper.isEmpty(currInitialValues);
    setIsNotication(!isEmpty);
  }, [currInitialValues]);

  const handleSearch = (e) => {
    const values = form.getFieldsValue([
      'searchText',
      'status',
      'createdBy',
      'reporters',
      'assignees',
      'priorities',
      'jobTypes',
      'customers',
      'stickies',
    ]);
    setCurrInitialValues({
      ...defaultValues,
      searchText: values.searchText,
      priorities: values.priorities || [],
      stickies: values.stickies || [],
      status: values.status || [],
    });
    handleChangeSearchParams({
      ...values,
      page: 1,
      assignees: draftCheckedValues.assignees ? -1 : values.assignees,
      reporters: draftCheckedValues.reporters ? -1 : values.reporters,
      customers: draftCheckedValues.customers ? -1 : values.customers,
    });
    setCheckedValues(draftCheckedValues);
    setOpenPop(false);
  };

  const handleConfirmPop = (e: any) => {
    handleSearch(e);
  };

  const handleCancelPop = () => {
    setDefaultValues(initial);
    setDraftCheckedValues(initLabelValues);
    form.resetFields();
    setOpenPop(true);
  };

  // Get job type
  const [priorityOptions, setPriorityOptions] = useState<any>();
  const [stickyOptions, setStickyOptions] = useState<any>();

  useEffect(() => {
    const fetchPriorityOptions = async () => {
      const priorityStatusShopCat: Array<any> = getSelectAllOptionsByValues(
        categories?.priorityStatusShopCat || [],
        true,
      );
      setPriorityOptions(priorityStatusShopCat);
    };
    fetchPriorityOptions();

    const fetchStickyOptions = async () => {
      const sticksOptions: Array<any> = getSelectAllOptionsByValues(
        categories?.stickyStatusShopCat || [],
      );
      setStickyOptions(sticksOptions);
    };
    fetchStickyOptions();
  }, [categories]);

  const handleChangeSelect = (e: any, option: any, fieldName: string) => {
    setDefaultValues((pre) => ({
      ...pre,
      [fieldName]: option,
    }));
  };

  const handleChangeLabelCheckbox = (e: any, fieldName: string) => {
    if (e.target.checked) {
      form.setFieldsValue({ [fieldName]: [] });
    }
    setDraftCheckedValues((pre) => ({
      ...pre,
      [fieldName]: e.target.checked,
    }));
    setDefaultValues((pre) => ({
      ...pre,
      [fieldName]: [],
    }));
  };

  return {
    statusOptions,
    draftCheckedValues,
    form,
    defaultValues,
    openPop,
    setOpenPop,
    handleConfirmPop,
    handleCancelPop,

    assigneesSearchParams,
    setAssigneesSearchParams,

    reportersSearchParams,
    setReportersSearchParams,

    stickyOptions,
    priorityOptions,

    createBySearchParams,
    setCreateBySearchParams,

    jobTypeSearchParams,
    setJobTypeSearchParams,

    isNotication,
    handleChangeSelect,
    handleChangeLabelCheckbox,

    relatedCustomersSearchParams,
  };
};
export default useTaskFilter;

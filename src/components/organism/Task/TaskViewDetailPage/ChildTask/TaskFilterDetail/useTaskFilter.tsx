import { Form } from 'antd';
import { useEffect, useState } from 'react';
import dayjs from 'dayjs';

import { dateTimeFormat, pageSize } from 'shared/constants/AppConst';
import { EmployeeStatus } from 'shared/constants/AppStatus';
import ObjectHelper from 'utils/ObjectHelper';

const useTaskFilterDetail = (
  handleChangeSearchParams: (params: any, resetRecord?: boolean) => void,
) => {
  const [form] = Form.useForm();
  const [statusSearchParams, setStatusSearchParams] = useState<any>({
    page: 1,
    pageSize: pageSize.LOAD_MORE,
    viewMode: true,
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
    viewMode: true,
    isAlphabet: true,
  });
  const [openPop, setOpenPop] = useState(false);

  const initial: {
    searchText: string;
    status: string[];
    assignees: string[];
    time: any;
  } = {
    searchText: '',
    status: [],
    assignees: [],
    time: null,
  };
  const [defaultValues, setDefaultValues] = useState(initial);
  const [currInitialValues, setCurrInitialValues] = useState<any>(initial);
  const [isNotication, setIsNotication] = useState<boolean>(false);

  useEffect(() => {
    if (openPop) {
      const { fromDate, toDate } = currInitialValues;
      const dynamicFields = ['assignees'];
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
          status: currInitialValues?.status,
          time:
            fromDate && toDate
              ? [
                  dayjs(fromDate, dateTimeFormat[0]),
                  dayjs(toDate, dateTimeFormat[0]),
                ]
              : undefined,
        },
      );
      form.setFieldsValue(initialValues);
      setDefaultValues(currInitialValues);
    }
  }, [openPop]);

  const handleSearch = (e) => {
    // Values not contain loadmore values
    const values = form.getFieldsValue([
      'searchText',
      'status',
      'time',
      'assignees',
    ]);
    const newCurrInitialValues = {
      ...defaultValues,
      searchText: values.searchText,
      status: values.status || [],
      fromDate: values.time?.[0]
        ? values.time[0].format(dateTimeFormat[0])
        : null,
      toDate: values.time?.[1]
        ? values.time[1].format(dateTimeFormat[0])
        : null,
    };
    setCurrInitialValues(newCurrInitialValues);
    const isEmpty = ObjectHelper.isEmpty(newCurrInitialValues);
    setIsNotication(!isEmpty);
    handleChangeSearchParams({
      ...values,
      fromDate: values.time?.[0]
        ? values.time[0].format(dateTimeFormat[0])
        : null,
      toDate: values.time?.[1]
        ? values.time[1].format(dateTimeFormat[0])
        : null,
      page: 1,
    });
    setOpenPop(false);
  };

  const handleConfirmPop = (e) => {
    handleSearch(e);
    const hasValues = form.getFieldsValue();
    const isEmpty = Object.values(hasValues).every(
      (value: any) => value === undefined || value?.length === 0,
    );
    setIsNotication(!isEmpty);
  };

  const handleCancelPop = () => {
    form.resetFields();
    setDefaultValues(initial);
  };

  const handleChangeSelect = (e: any, option: any, fieldName: string) => {
    setDefaultValues((pre) => ({
      ...pre,
      [fieldName]: option,
    }));
  };
  return {
    defaultValues,
    form,
    openPop,
    setOpenPop,
    handleConfirmPop,
    handleCancelPop,

    assigneesSearchParams,
    setAssigneesSearchParams,

    statusSearchParams,
    setStatusSearchParams,

    isNotication,
    handleChangeSelect,
  };
};
export default useTaskFilterDetail;

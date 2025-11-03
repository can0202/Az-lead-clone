import { Form } from 'antd';
import { useEffect, useState } from 'react';
import dayjs from 'dayjs';

import { dateTimeFormat, pageSize } from 'shared/constants/AppConst';
import { EmployeeStatus } from 'shared/constants/AppStatus';
import ObjectHelper from 'utils/ObjectHelper';
const useTaskFilter = (
  handleChangeSearchParams: (params: any, hasParams?: boolean) => void,
) => {
  const [form] = Form.useForm();
  const [openPop, setOpenPop] = useState(false);

  const initial: {
    searchText: string;
    assignees: any;
    fromDate: string;
    toDate: string;
  } = {
    searchText: '',
    assignees: [],
    fromDate: '',
    toDate: '',
  };

  const [isNotication, setIsNotication] = useState<boolean>(false);
  const [defaultValues, setDefaultValues] = useState(initial);
  const [currInitialValues, setCurrInitialValues] = useState<any>(initial);

  const [assigneesSearchParams, setAssigneesSearchParams] = useState({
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
  });

  useEffect(() => {
    if (openPop) {
      const { fromDate, toDate } = currInitialValues;
      const initialValues = {
        searchText: currInitialValues?.searchText,
        assignees: currInitialValues?.assignees?.map(
          (item: any) => item?.value,
        ),
        time:
          fromDate && toDate
            ? [
                dayjs(fromDate, dateTimeFormat[0]),
                dayjs(toDate, dateTimeFormat[0]),
              ]
            : undefined,
      };
      form.setFieldsValue(initialValues);
      setDefaultValues(currInitialValues);
    }
  }, [openPop]);

  useEffect(() => {
    const isEmpty = ObjectHelper.isEmpty(currInitialValues);
    setIsNotication(!isEmpty);
  }, [currInitialValues]);

  const handleSearch = () => {
    const values = form.getFieldsValue();
    const emptyParams: boolean = !ObjectHelper.isEmpty(values);
    const newCurrInitialValues = {
      ...defaultValues,
      searchText: values.searchText,
      status: values.status || [],
      fromDate: values?.time?.[0]?.format(dateTimeFormat[0]),
      toDate: values?.time?.[1]?.format(dateTimeFormat[0]),
    };
    setCurrInitialValues(newCurrInitialValues);
    handleChangeSearchParams(
      {
        ...values,
        page: 1,
        searchText: values.searchText,
        status: values.status,
        fromDate: values?.time?.[0]?.format(dateTimeFormat[0]),
        toDate: values?.time?.[1]?.format(dateTimeFormat[0]),
      },
      emptyParams,
    );
  };
  const handleConfirmPop = () => {
    handleSearch();
    setOpenPop(false);
  };

  const handleCancelPop = () => {
    setDefaultValues(initial);
    form.resetFields();
    // setOpenPop(true);
  };

  const handleChangeSelect = (e: any, option: any, fieldName: string) => {
    setDefaultValues((pre) => ({
      ...pre,
      [fieldName]: option,
    }));
  };

  return {
    form,
    openPop,
    setOpenPop,
    handleConfirmPop,
    handleCancelPop,
    assigneesSearchParams,
    setAssigneesSearchParams,
    handleChangeSelect,
    defaultValues,
    isNotication,
  };
};
export default useTaskFilter;

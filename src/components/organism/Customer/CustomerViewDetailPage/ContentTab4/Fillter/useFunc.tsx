import { AppState } from '@auth0/auth0-react';
import { Form } from 'antd';
import { useEffect, useState } from 'react';
import { useSelector } from 'react-redux';
import dayjs from 'dayjs';

import { dateTimeFormat } from 'shared/constants/AppConst';
import ObjectHelper, { getSelectAllOptionsByValues } from 'utils/ObjectHelper';

const useCustomerDetailFilterTab3 = (
  handleChangeSearchParams: (params: any, resetRecord?: boolean) => void,
) => {
  const { categories } = useSelector<AppState, AppState['category']>(
    ({ category }) => category,
  );

  const [form] = Form.useForm();
  const [typeOptions, setTypeOptions] = useState<
    Array<{ label: string; value: string }>
  >([]);
  const [openPop, setOpenPop] = useState(false);

  const initial = {
    fromDate: '',
    toDate: '',
    types: [],
  };
  const [isNotication, setIsNotication] = useState<boolean>(false);
  const [defaultValues, setDefaultValues] = useState(initial);
  const [currInitialValues, setCurrInitialValues] = useState<{
    fromDate: string;
    toDate: string;
    types: string[];
  }>(initial);

  useEffect(() => {
    if (categories) {
      const typeOptions: Array<{ label: string; value: string }> =
        getSelectAllOptionsByValues(categories?.customerTypeLogShopCat || []);
      setTypeOptions(typeOptions);
    }
  }, [categories]);

  useEffect(() => {
    if (openPop) {
      const { fromDate, toDate, types } = currInitialValues;
      const initialValues = {
        time:
          fromDate && toDate
            ? [
                dayjs(fromDate, dateTimeFormat[0]),
                dayjs(toDate, dateTimeFormat[0]),
              ]
            : undefined,
        types: types && types.length ? types : undefined,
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
    setCurrInitialValues({
      ...defaultValues,
      types: values.types || [],
      fromDate: values?.time?.[0]?.format(dateTimeFormat[0]),
      toDate: values?.time?.[1]?.format(dateTimeFormat[0]),
    });
    handleChangeSearchParams({
      ...values,
      page: 1,
    });
  };
  const handleConfirmPop = () => {
    handleSearch();
    setOpenPop(false);
  };

  const handleCancelPop = () => {
    form.resetFields();
    // setOpenPop(true);
  };
  return {
    form,
    typeOptions,
    openPop,
    setOpenPop,
    defaultValues,
    handleConfirmPop,
    handleCancelPop,
    isNotication,
  };
};
export default useCustomerDetailFilterTab3;

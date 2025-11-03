import { AppState } from '@auth0/auth0-react';
import { Form } from 'antd';
import { useEffect, useState } from 'react';
import { useSelector } from 'react-redux';

import { pageSize } from 'shared/constants/AppConst';
import ObjectHelper, { getSelectAllOptionsByValues } from 'utils/ObjectHelper';

const useFilter = (
  handleChangeSearchParams: (params: any, emptyParams?: boolean) => void,
) => {
  const { categories } = useSelector<AppState, AppState['category']>(
    ({ category }) => category,
  );
  const [form] = Form.useForm();

  const [isNotication, setIsNotication] = useState<boolean>(false);
  const initial: {
    searchText: string;
    forms: string[];
    status: string[];
  } = {
    searchText: '',
    forms: [],
    status: [],
  };
  const [defaultValues, setDefaultValues] = useState(initial);
  const [currInitialValues, setCurrInitialValues] = useState<any>(initial);
  const [openPop, setOpenPop] = useState(false);
  const [statusOptions, setStatusOptions] = useState<
    { label: string; value: string }[]
  >([]);

  useEffect(() => {
    if (openPop) {
      const initialValues = {
        searchText: currInitialValues?.searchText,
        forms: currInitialValues?.forms?.map((item: any) =>
          item.value.toString(),
        ),
        status: currInitialValues?.status,
      };
      form.setFieldsValue(initialValues);
      setDefaultValues(currInitialValues);
    }
  }, [openPop]);

  useEffect(() => {
    const isEmpty = ObjectHelper.isEmpty(currInitialValues);
    setIsNotication(!isEmpty);
  }, [currInitialValues]);

  // Handle project
  const [formSearchParams, setFormSearchParams] = useState({
    page: 1,
    pageSize: pageSize.LOAD_MORE,
    searchText: '',
    isLoadMore: true,
    isAlphabet: true,
  });

  useEffect(() => {
    if (categories?.usedStatusShopCat) {
      const usedStatusShopCat: any = categories?.usedStatusShopCat || [];
      const statusOptions: any = getSelectAllOptionsByValues(usedStatusShopCat);
      setStatusOptions(statusOptions);
    }
  }, [categories]);

  const handleSearch = (e) => {
    const values = form.getFieldsValue();
    setCurrInitialValues({
      ...defaultValues,
      searchText: values.searchText,
      status: values.status || [],
    });
    const emptyParams = ObjectHelper.isEmpty(values);
    handleChangeSearchParams({ ...values, page: 1 }, emptyParams);
  };

  const handleConfirmPop = (e) => {
    handleSearch(e);
    setOpenPop(false);
  };

  const handleCancelPop = () => {
    setDefaultValues(initial);
    form.resetFields();
  };

  const handleChangeSelect = (e: any, option: any, fieldName: string) => {
    setDefaultValues((pre) => ({
      ...pre,
      [fieldName]: option,
    }));
  };

  return {
    form,
    defaultValues,
    statusOptions,
    formSearchParams,
    setFormSearchParams,
    handleSearch,
    openPop,
    setOpenPop,
    handleConfirmPop,
    handleCancelPop,
    isNotication,
    handleChangeSelect,
  };
};
export default useFilter;

import { AppState } from '@auth0/auth0-react';
import { Form } from 'antd';
import { useEffect, useState } from 'react';
import { useSelector } from 'react-redux';

import ObjectHelper from 'utils/ObjectHelper';

const useRolesFilter = (
  handleChangeSearchParams: (params: any, resetRecord?: boolean) => void,
) => {
  const [form] = Form.useForm();
  const [openPop, setOpenPop] = useState(false);

  const { categories } = useSelector<AppState, AppState['category']>(
    ({ category }) => category,
  );
  const [isNotification, setIsNotification] = useState(false);
  const [statusOptions, setStatusOptions] = useState<
    { label: string; value: string }[]
  >([]);
  const initial: {
    searchText: string;
    status: string[];
  } = {
    searchText: '',
    status: [],
  };
  const [defaultValues, setDefaultValues] = useState(initial);
  const [currInitialValues, setCurrInitialValues] = useState(initial);

  useEffect(() => {
    if (categories?.usedStatusShopCat) {
      const usedStatusShopCat: any = categories?.usedStatusShopCat;
      const statusOptions: any = [{ label: 'Tất cả', value: '' }];
      usedStatusShopCat?.map((item: { name: string; code: string }) => {
        statusOptions.push({
          label: item.name,
          value: item.code,
        });
      });
      setStatusOptions(statusOptions);
    }
  }, [categories]);

  useEffect(() => {
    if (openPop) {
      const dynamicFields = [];
      const initialValues = dynamicFields?.reduce(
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
        },
      );
      form.setFieldsValue(initialValues);
      setDefaultValues(initialValues);
    }
  }, [openPop]);

  const handleSearch = (e) => {
    const values = form.getFieldsValue();
    const isNotification = !ObjectHelper.isEmpty(form.getFieldsValue());
    setIsNotification(isNotification);
    setCurrInitialValues({
      ...values,
    });
    handleChangeSearchParams({
      ...values,
      page: 1,
    });
    setOpenPop(false);
  };
  const handleConfirmPop = (e) => {
    handleSearch(e);
  };

  const handleCancelPop = () => {
    setDefaultValues(initial);
    form.resetFields();
  };
  return {
    isNotification,
    form,
    defaultValues,
    handleSearch,
    openPop,
    setOpenPop,
    handleConfirmPop,
    handleCancelPop,
    statusOptions,
  };
};
export default useRolesFilter;

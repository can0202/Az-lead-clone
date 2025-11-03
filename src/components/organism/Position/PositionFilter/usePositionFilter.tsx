import { AppState } from '@auth0/auth0-react';
import { Form } from 'antd';
import { useEffect, useState } from 'react';
import { useSelector } from 'react-redux';

import ObjectHelper from 'utils/ObjectHelper';

const useJobTitleFilter = (handleChangeSearchParams: (params: any) => void) => {
  const { categories } = useSelector<AppState, AppState['category']>(
    ({ category }) => category,
  );
  const [form] = Form.useForm();
  const [isNotication, setIsNotication] = useState(false);
  const [statusOptions, setStatusOptions] = useState<
    { label: string; value: string }[]
  >([]);
  const [openPop, setOpenPop] = useState(false);
  const initSearchParams = {
    searchText: '',
    usedStatus: '',
  };
  const [searchParams, setSearchParams] = useState<{
    searchText: string;
    usedStatus: any;
  }>(initSearchParams);

  const [initialValues, setInitialValues] = useState<any>(null);
  useEffect(() => {
    if (openPop) {
      const { searchText, usedStatus } = searchParams;
      form.setFieldsValue({
        searchText: searchText,
        usedStatus: usedStatus || undefined,
      });
      setInitialValues({ ...searchParams });
    } else setInitialValues(null);
  }, [openPop]);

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

  const handleSearch = (e) => {
    const { searchText, usedStatus } = form.getFieldsValue();
    const searchParams = {
      searchText: searchText,
      usedStatus: usedStatus,
    };
    const isEmpty = ObjectHelper.isEmpty(searchParams);
    setIsNotication(!isEmpty);
    setSearchParams(searchParams);
    handleChangeSearchParams({
      ...searchParams,
      page: 1,
    });
    setOpenPop(false);
  };
  const handleConfirmPop = (e) => {
    handleSearch(e);
  };

  const handleCancelPop = () => {
    form.resetFields();
    setOpenPop(true);
  };

  return {
    isNotication,
    form,
    initialValues,
    handleSearch,
    openPop,
    setOpenPop,
    handleConfirmPop,
    handleCancelPop,
    statusOptions,
  };
};
export default useJobTitleFilter;

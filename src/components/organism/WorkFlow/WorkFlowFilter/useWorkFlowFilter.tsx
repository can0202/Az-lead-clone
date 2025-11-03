import { AppState } from '@auth0/auth0-react';
import { Form } from 'antd';
import { useEffect, useState } from 'react';
import { useSelector } from 'react-redux';

import ObjectHelper from 'utils/ObjectHelper';

const useWorkFlowFilter = (
  handleChangeSearchParams: (params: any, resetRecord?: boolean) => void,
) => {
  const { categories } = useSelector<AppState, AppState['category']>(
    ({ category }) => category,
  );
  const [hasSearchParams, setHasSearchParams] = useState(false);
  const [form] = Form.useForm();
  const [statusOptions, setStatusOptions] = useState<
    { label: string; value: string }[]
  >([]);
  const [openPop, setOpenPop] = useState(false);

  const initSearchParams = {
    searchText: '',
    status: [],
    projectCode: '',
  };
  const [searchParams, setSearchParams] = useState<{
    searchText: string;
    status: string[];
    projectCode: string;
  }>(initSearchParams);

  useEffect(() => {
    if (openPop) {
      form.setFieldsValue({
        searchText: searchParams?.searchText,
        status: searchParams?.status,
      });
    }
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
    const { searchText, status } = form.getFieldsValue();
    const searchParams = {
      searchText: searchText ? searchText : '',
      status: status,
    };
    const hasSearchParams = !ObjectHelper.isEmpty(searchParams);
    setHasSearchParams(hasSearchParams);
    setSearchParams((pre) => ({ ...pre, ...searchParams }));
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
  };
  return {
    hasSearchParams,
    form,
    handleSearch,
    openPop,
    setOpenPop,
    searchParams,
    handleConfirmPop,
    handleCancelPop,
    statusOptions,
  };
};
export default useWorkFlowFilter;

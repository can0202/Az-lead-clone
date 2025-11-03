import { AppState } from '@auth0/auth0-react';
import { Form } from 'antd';
import { useEffect, useState } from 'react';
import { useSelector } from 'react-redux';

import ObjectHelper from 'utils/ObjectHelper';

const useFormFilter = (
  handleChangeSearchParams: (params: any, resetRecord?: boolean) => void,
) => {
  const { categories } = useSelector<AppState, AppState['category']>(
    ({ category }) => category,
  );
  const [form] = Form.useForm();
  const [statusOptions, setStatusOptions] = useState<
    { label: string; value: string }[]
  >([]);
  const [openPop, setOpenPop] = useState(false);
  const [isNotication, setIsNotication] = useState(false);
  const initSearchParams = {
    searchText: '',
    status: [],
  };
  const [searchParams, setSearchParams] = useState<{
    searchText: string;
    status: string[];
  }>(initSearchParams);

  const [initialValues, setInitialValues] = useState<any>(null);
  useEffect(() => {
    if (openPop) {
      form.setFieldsValue({
        searchText: searchParams?.searchText,
        status: searchParams?.status,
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
    const { searchText, status } = form.getFieldsValue();
    const searchParams = {
      page: 1,
      searchText: searchText,
      status: status,
    };
    const isNotication = !ObjectHelper.isEmpty(form.getFieldsValue());
    setIsNotication(isNotication);
    setSearchParams(searchParams);
    handleChangeSearchParams(searchParams);
    setOpenPop(false);
  };
  const handleConfirmPop = (e) => {
    handleSearch(e);
  };

  const handleCancelPop = () => {
    form.resetFields();
    // setOpenPop(true);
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
export default useFormFilter;

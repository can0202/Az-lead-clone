import { Form } from 'antd';
import { useEffect, useState } from 'react';

const useInventoryDetailFilter = (
  handleChangeSearchParams: (params: any, resetRecord?: boolean) => void,
) => {
  const [form] = Form.useForm();
  const [isNotication, setIsNotication] = useState(false);
  const [openPop, setOpenPop] = useState(false);
  const initSearchParams = {
    searchText: '',
  };
  const [searchParams, setSearchParams] = useState<{
    searchText: string;
  }>(initSearchParams);

  useEffect(() => {
    if (openPop) {
      const { searchText } = searchParams;
      form.setFieldsValue({
        searchText: searchText && searchText ? searchText : '',
      });
    }
  }, [openPop]);

  const handleSearch = () => {
    const { searchText } = form.getFieldsValue();
    setIsNotication(searchText);
    const searchParams = {
      page: 1,
      searchText: searchText && searchText ? searchText : '',
    };
    setSearchParams({
      searchText: searchParams?.searchText,
    });
    handleChangeSearchParams(searchParams, true);
    setOpenPop(false);
  };
  const handleConfirmPop = () => {
    handleSearch();
  };

  const handleCancelPop = () => {
    form.resetFields();
    // setOpenPop(true);
  };
  return {
    form,
    openPop,
    setOpenPop,
    handleConfirmPop,
    handleCancelPop,
    isNotication,
  };
};
export default useInventoryDetailFilter;

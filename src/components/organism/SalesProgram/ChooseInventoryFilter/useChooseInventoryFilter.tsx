import { Form } from 'antd';
import { useState } from 'react';

import { pageSize } from 'shared/constants/AppConst';

const useChooseInventoryFilter = (
  handleChangeSearchParams: (params: any) => void,
) => {
  const [form] = Form.useForm();
  const [warehouseSearchParams, setWarehouseSearchParams] = useState({
    page: 1,
    pageSize: pageSize.LOAD_MORE,
    searchText: '',
    isAlphabet: true,
    isLoadMore: true,
  });

  const handleSearch = () => {
    const { searchText, inventoryWarehouseCode } = form.getFieldsValue();
    handleChangeSearchParams({
      page: 1,
      searchText,
      inventoryWarehouseCode,
    });
  };

  return {
    form,
    handleSearch,
    warehouseSearchParams,
    setWarehouseSearchParams,
  };
};
export default useChooseInventoryFilter;

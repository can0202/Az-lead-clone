import { Form } from 'antd';
import { useEffect, useState } from 'react';
import { AppState } from '@auth0/auth0-react';
import { useSelector } from 'react-redux';

import { pageSize } from 'shared/constants/AppConst';

const useSalesTransactionFilter = (
  currentRecord: any,
  handleChangeSearchParams: (params: any) => void,
) => {
  const [form] = Form.useForm();
  const [openPop, setOpenPop] = useState(false);
  const { categories } = useSelector<AppState, AppState['category']>(
    ({ category }) => category,
  );
  const [searchParams, setSearchParams] = useState<{
    searchText: string;
    inventoryWarehouseCode: string;
    status: string[];
  }>({
    searchText: '',
    inventoryWarehouseCode: '',
    status: [],
  });
  const [statusOptions, setStatusOptions] = useState<
    {
      label: string;
      value: string;
    }[]
  >();

  useEffect(() => {
    form.resetFields();
  }, [currentRecord]);

  useEffect(() => {
    if (openPop) {
      const { searchText, inventoryWarehouseCode, status } = searchParams;
      form.setFieldsValue({
        searchText: searchText ? searchText : '',
        status: status ? status : undefined,
        inventoryWarehouseCode: inventoryWarehouseCode
          ? inventoryWarehouseCode
          : undefined,
      });
    }
  }, [openPop]);

  // Handle inventory table
  const [wareHouseSearchParams, setWareHouseSearchParams] = useState({
    page: 1,
    pageSize: pageSize.LOAD_MORE,
    searchText: '',
  });
  useEffect(() => {
    if (categories?.inventorySalesStatusShopCat) {
      const inventorySalesStatus: any = categories?.inventorySalesStatusShopCat;
      const statusOptions: any = [{ label: 'Tất cả', value: '' }];
      inventorySalesStatus?.map((item: { name: string; code: string }) => {
        statusOptions.push({
          label: item.name,
          value: item.code,
        });
      });
      setStatusOptions(statusOptions);
    }
  }, [categories]);

  const handleSearch = (e: any) => {
    const { searchText, status, inventoryWarehouseCode } =
      form.getFieldsValue();
    const searchParams = {
      page: 1,
      searchText: searchText ? searchText : '',
      inventoryWarehouseCode: inventoryWarehouseCode,
      status: status,
    };
    setSearchParams(searchParams);
    handleChangeSearchParams(searchParams);
  };

  return {
    form,
    searchParams,
    statusOptions,
    wareHouseSearchParams,
    setWareHouseSearchParams,
    handleSearch,
    openPop,
    setOpenPop,
  };
};
export default useSalesTransactionFilter;

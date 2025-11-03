import { Form } from 'antd';
import { useEffect, useState } from 'react';
import { AppState } from '@auth0/auth0-react';
import { useDispatch, useSelector } from 'react-redux';

import { pageSize } from 'shared/constants/AppConst';

const useSalesTransactionFilter = (
  handleChangeSearchParams: (params: any) => void,
) => {
  const dispatch = useDispatch();
  const [form] = Form.useForm();
  const [popOpen, setPopOpen] = useState(false);
  const { categories } = useSelector<AppState, AppState['category']>(
    ({ category }) => category,
  );
  const [warehouseSearchParams, setWarehouseSearchParams] = useState({
    page: 1,
    pageSize: pageSize.LOAD_MORE,
    searchText: '',
  });

  const [salesProgramsSearchParams, setSalesProgramsSearchParams] = useState({
    page: 1,
    pageSize: pageSize.LOAD_MORE,
    searchText: '',
  });
  const [statusOptions, setStatusOptions] = useState<
    {
      label: string;
      value: string;
    }[]
  >();
  // Handle sales programs
  const [searchParams, setSearchParams] = useState<{
    searchText: string;
    inventoryWarehouseCode: string;
    salesProgramCode: string;
    status: string;
  }>({
    searchText: '',
    inventoryWarehouseCode: '',
    salesProgramCode: '',
    status: '',
  });

  useEffect(() => {
    if (categories?.inventorySalesStatusShopCat) {
      const inventorySalesStatus: any = categories?.inventorySalesStatusShopCat;
      // const statusOptions: any = [{label: 'Tất cả', value: ''}];
      const statusOptions: Array<{ label: string; value: string }> = [];
      inventorySalesStatus?.map((item: { name: string; code: string }) => {
        statusOptions.push({
          label: item.name,
          value: item.code,
        });
      });
      setStatusOptions(statusOptions);
    }
  }, [categories]);

  useEffect(() => {
    if (popOpen) {
      const { searchText, inventoryWarehouseCode, salesProgramCode, status } =
        searchParams;
      form.setFieldsValue({
        searchText: searchText ? searchText : '',
        inventoryWarehouseCode: inventoryWarehouseCode
          ? inventoryWarehouseCode
          : undefined,
        salesProgramCode: salesProgramCode ? salesProgramCode : undefined,
        status: status ? status : undefined,
      });
    }
  }, [popOpen]);

  const handleSearch = () => {
    const searchParams = {
      ...form.getFieldsValue(),
    };
    setSearchParams(searchParams);
    handleChangeSearchParams(searchParams);
    setPopOpen(false);
  };

  const handleSubmitPopup = () => {
    handleSearch();
  };

  const handleCancelPopup = () => {
    form.resetFields();
  };

  return {
    form,
    statusOptions,

    popOpen,
    setPopOpen,
    handleSubmitPopup,
    handleCancelPopup,

    warehouseSearchParams,
    setWarehouseSearchParams,

    salesProgramsSearchParams,
    setSalesProgramsSearchParams,
  };
};
export default useSalesTransactionFilter;

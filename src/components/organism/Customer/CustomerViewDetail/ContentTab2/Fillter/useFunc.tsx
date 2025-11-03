import { AppState } from '@auth0/auth0-react';
import { Form } from 'antd';
import { useEffect, useState } from 'react';
import { useSelector } from 'react-redux';

import { pageSize } from 'shared/constants/AppConst';
import ObjectHelper, { getSelectAllOptionsByValues } from 'utils/ObjectHelper';

const useCustomerDetailFilterTab2 = (
  handleChangeSearchParams: (params: any, emptyParams?: boolean) => void,
) => {
  const { categories } = useSelector<AppState, AppState['category']>(
    ({ category }) => category,
  );
  const [form] = Form.useForm();
  const [statusOptions, setStatusOptions] = useState<
    Array<{ label: string; value: string }>
  >([]);
  const [openPop, setOpenPop] = useState(false);

  const [isNotication, setIsNotication] = useState<boolean>(false);
  const initial: {
    searchText: string;
    inventoryWarehouseCode: string[];
    approveStatus: string[];
  } = {
    searchText: '',
    inventoryWarehouseCode: [],
    approveStatus: [],
  };
  const [defaultValues, setDefaultValues] = useState(initial);
  const [currInitialValues, setCurrInitialValues] = useState<any>(initial);

  const [warehouseSearchParams, setWarehouseSearchParams] = useState({
    page: 1,
    pageSize: pageSize.LOAD_MORE,
    isLoadMore: true,
    isAlphabet: true,
    viewMode: true,
  });

  useEffect(() => {
    if (categories) {
      const typeOptions: Array<{ label: string; value: string }> =
        getSelectAllOptionsByValues(
          categories?.inventoryApproveStatusShopCat || [],
        );
      setStatusOptions(typeOptions);
    }
  }, [categories]);

  useEffect(() => {
    if (openPop) {
      const initialValues = {
        searchText: currInitialValues?.searchText,
        inventoryWarehouseCode: currInitialValues?.inventoryWarehouseCode?.map(
          (item: any) => item.value.toString(),
        ),
        approveStatus: currInitialValues?.approveStatus,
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
    const emptyParams = ObjectHelper.isEmpty(values);
    setIsNotication(!emptyParams);
    setCurrInitialValues({
      ...defaultValues,
      searchText: values.searchText,
      approveStatus: values.approveStatus || [],
    });
    handleChangeSearchParams({ ...values, page: 1 }, emptyParams);
  };
  const handleConfirmPop = () => {
    handleSearch();
    setOpenPop(false);
  };

  const handleCancelPop = () => {
    setDefaultValues(initial);
    form.resetFields();
    // setOpenPop(true);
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
    openPop,
    setOpenPop,
    handleConfirmPop,
    handleCancelPop,
    warehouseSearchParams,
    setWarehouseSearchParams,
    handleChangeSelect,

    isNotication,
  };
};
export default useCustomerDetailFilterTab2;

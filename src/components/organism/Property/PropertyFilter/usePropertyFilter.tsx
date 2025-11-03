import { AppState } from '@auth0/auth0-react';
import { Form } from 'antd';
import { useEffect, useState } from 'react';
import { useSelector } from 'react-redux';

import { onGetDataTypes } from 'redux/actions/Categories';
import ObjectHelper from 'utils/ObjectHelper';

const usePropertyFilter = (
  handleChangeSearchParams: (params: any, resetRecord?: boolean) => void,
) => {
  const { categories } = useSelector<AppState, AppState['category']>(
    ({ category }) => category,
  );
  const [form] = Form.useForm();
  const [isNotification, setIsNotification] = useState(false);
  const [dataTypeOptions, setDataTypeOptions] = useState<
    Array<{ label: string; value: string }>
  >([]);
  const [statusOptions, setStatusOptions] = useState<
    { label: string; value: string }[]
  >([]);
  const [dataOptions, setDataOptions] = useState<
    Array<{ label: string; value: string }>
  >([]);
  const [openPop, setOpenPop] = useState(false);

  const initSearchParams = {
    searchText: '',
    dataTypeCode: [],
    usedStatus: [],
    isSystem: ['1'],
  };
  const [searchParams, setSearchParams] = useState<{
    searchText: string;
    dataTypeCode: string[];
    usedStatus: string[];
    isSystem: string[];
  }>(initSearchParams);

  useEffect(() => {
    if (openPop) {
      form.setFieldsValue({
        searchText: searchParams?.searchText,
        dataTypeCode: searchParams?.dataTypeCode,
        usedStatus: searchParams?.usedStatus,
        isSystem: searchParams?.isSystem,
      });
    }
  }, [openPop, searchParams, form]);

  useEffect(() => {
    if (categories) {
      const usedStatusShopCat: any = categories?.usedStatusShopCat;
      const statusOptions: any = [{ label: 'Tất cả', value: '' }];
      usedStatusShopCat?.map((item: { name: string; code: string }) => {
        statusOptions.push({
          label: item.name,
          value: item.code,
        });
      });
      setStatusOptions(statusOptions);

      const propertyTypeShopCat: any = categories?.propertyTypeShopCat;
      const dataOptions: any = [{ label: 'Tất cả', value: '' }];
      propertyTypeShopCat?.map((item: { name: string; code: string }) => {
        dataOptions.push({
          label: item.name,
          value: item.code,
        });
      });
      setDataOptions(dataOptions);
    }
  }, [categories]);

  useEffect(() => {
    const fetchDataTypeOptions = async () => {
      const options: Array<{ label: string; value: string }> = [
        {
          label: 'Tất cả',
          value: '',
        },
      ];
      const res: Array<any> = (await onGetDataTypes(true)) ?? [];
      res.map((item) => {
        options.push({
          label: item?.name,
          value: item?.code,
        });
      });
      setDataTypeOptions(options);
    };
    fetchDataTypeOptions();
  }, []);

  const handleSearch = (e) => {
    const { searchText, dataTypeCode, usedStatus, isSystem } =
      form.getFieldsValue();
    const searchParams = {
      page: 1,
      searchText: searchText ? searchText : '',
      dataTypeCode: dataTypeCode,
      usedStatus: usedStatus,
      isSystem: isSystem,
    };
    const isNotification = !ObjectHelper.isEmpty(form.getFieldsValue());
    setIsNotification(isNotification);
    setSearchParams(searchParams);
    handleChangeSearchParams(searchParams);
    setOpenPop(false);
  };
  const handleConfirmPop = (e) => {
    handleSearch(e);
  };

  const handleCancelPop = () => {
    form.resetFields();
  };
  return {
    isNotification,
    form,
    handleSearch,
    openPop,
    setOpenPop,
    searchParams,
    handleConfirmPop,
    handleCancelPop,
    dataTypeOptions,
    statusOptions,
    dataOptions,
  };
};
export default usePropertyFilter;

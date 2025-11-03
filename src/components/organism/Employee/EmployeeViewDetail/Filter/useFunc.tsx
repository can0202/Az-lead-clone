import { AppState } from '@auth0/auth0-react';
import { Form } from 'antd';
import { useEffect, useState } from 'react';
import { useSelector } from 'react-redux';
import dayjs from 'dayjs';

import { dateTimeFormat } from 'shared/constants/AppConst';
import ObjectHelper from 'utils/ObjectHelper';

const useEmployeeInfoDetailFilter = (
  handleChangeSearchParams: (params: any, resetRecord?: boolean) => void,
) => {
  const { categories } = useSelector<AppState, AppState['category']>(
    ({ category }) => category,
  );
  const [hasSearchParams, setHasSearchParams] = useState(false);
  const [form] = Form.useForm();
  const [typeOptions, setTypeOptions] = useState<
    Array<{ label: string; value: string }>
  >([]);
  const [openPop, setOpenPop] = useState(false);

  const initSearchParams = {
    fromDate: '',
    toDate: '',
    types: [],
  };
  const [searchParams, setSearchParams] = useState<{
    fromDate: string;
    toDate: string;
    types: string[];
  }>(initSearchParams);

  useEffect(() => {
    if (categories) {
      const typeOptions: Array<{ label: string; value: string }> = [
        { label: 'Tất cả', value: '' },
      ];
      categories?.employeeTypeLogShopCat?.map((item: any) => {
        typeOptions.push({
          label: item.name,
          value: item.code,
        });
      });
      setTypeOptions(typeOptions);
    }
  }, [categories]);

  useEffect(() => {
    if (openPop) {
      const { fromDate, toDate, types } = searchParams;
      form.setFieldsValue({
        time:
          fromDate && toDate
            ? [
                dayjs(fromDate, dateTimeFormat[0]),
                dayjs(toDate, dateTimeFormat[0]),
              ]
            : undefined,
        types: types && types.length ? types : undefined,
      });
    }
  }, [openPop]);

  const handleSearch = () => {
    const { time, types } = form.getFieldsValue();
    const hasSearchParams = !ObjectHelper.isEmpty(form.getFieldsValue());
    const searchParams = {
      fromDate: time ? time[0].format(dateTimeFormat[0]) : '',
      toDate: time ? time[1].format(dateTimeFormat[0]) : '',
      types: types && !Array.from(types)?.includes('') ? types : '',
    };
    setHasSearchParams(hasSearchParams);
    setSearchParams({
      fromDate: searchParams?.fromDate,
      toDate: searchParams?.toDate,
      types: searchParams?.types,
    });
    handleChangeSearchParams({
      ...searchParams,
      page: 1,
    });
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
    hasSearchParams,
    form,
    typeOptions,
    openPop,
    setOpenPop,
    searchParams,
    handleConfirmPop,
    handleCancelPop,
  };
};
export default useEmployeeInfoDetailFilter;

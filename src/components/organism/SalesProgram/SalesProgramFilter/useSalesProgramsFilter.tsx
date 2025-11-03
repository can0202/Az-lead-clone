import { AppState } from '@auth0/auth0-react';
import { Form } from 'antd';
import { useEffect, useState } from 'react';
import { useSelector } from 'react-redux';
import dayjs from 'dayjs';

import { dateTimeFormat } from 'shared/constants/AppConst';

const useSalesProgramsFilter = (
  handleChangeSearchParams: (params: any, resetRecord?: boolean) => void,
) => {
  const { categories } = useSelector<AppState, AppState['category']>(
    ({ category }) => category,
  );
  const [form] = Form.useForm();
  const [statusOptions, statusCartOptions] = useState<
    Array<{ label: string; value: string }>
  >([]);
  const [openPop, setOpenPop] = useState(false);

  const initSearchParams = {
    searchText: '',
    fromDate: '',
    toDate: '',
    status: [],
  };
  const [searchParams, setSearchParams] = useState<{
    searchText: string;
    fromDate: string;
    toDate: string;
    status: string[];
  }>(initSearchParams);

  useEffect(() => {
    if (categories) {
      const statusOptions: Array<{ label: string; value: string }> = [
        { label: 'Tất cả', value: '' },
      ];
      categories?.salesProgramStatusShopCat?.map((item: any) => {
        statusOptions.push({
          label: item.name,
          value: item.code,
        });
      });
      statusCartOptions(statusOptions);
    }
  }, [categories]);

  useEffect(() => {
    if (openPop) {
      const { searchText, fromDate, toDate, status } = searchParams;
      form.setFieldsValue({
        searchText: searchText ? searchText : '',
        time:
          fromDate && toDate
            ? [
                dayjs(fromDate, dateTimeFormat[0]),
                dayjs(toDate, dateTimeFormat[0]),
              ]
            : undefined,
        status: status ? status : undefined,
      });
    }
  }, [openPop]);

  const handleSearch = (e: any) => {
    const { searchText, time, status } = form.getFieldsValue();
    const searchParams = {
      page: 1,
      searchText: searchText ? searchText : '',
      fromDate: time ? time[0].format(dateTimeFormat[0]) : '',
      toDate: time ? time[1].format(dateTimeFormat[0]) : '',
      status: status,
    };
    setSearchParams(searchParams);
    handleChangeSearchParams(searchParams, true);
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
    form,
    searchParams,
    statusOptions,
    handleSearch,
    openPop,
    setOpenPop,
    handleConfirmPop,
    handleCancelPop,
  };
};
export default useSalesProgramsFilter;

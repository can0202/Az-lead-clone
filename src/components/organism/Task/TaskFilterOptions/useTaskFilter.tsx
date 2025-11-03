import { AppState } from '@auth0/auth0-react';
import { Form, message } from 'antd';
import dayjs from 'dayjs';
import { useEffect, useState } from 'react';
import { useSelector } from 'react-redux';

import { dateTimeFormat } from 'shared/constants/AppConst';
import { endAfterStart } from 'utils/DateHelper';
import { getOptionsByValues } from 'utils/ObjectHelper';

const useTaskFilter = (handleChangeSearchParams: (params: any) => void) => {
  const { categories } = useSelector<AppState, AppState['category']>(
    ({ category }) => category,
  );
  const [form] = Form.useForm();
  const [openPop, setOpenPop] = useState(false);
  const [isChooseTime, setIsChooseTime] = useState(false);
  const [timeOptions, setTimeOptions] = useState<any>([]);
  const [currSearchParams, setCurrSearchParams] = useState<any>({});
  const [buttonText, setButtonText] = useState('');

  useEffect(() => {
    if (openPop) {
      const fromDate = currSearchParams?.fromDate;
      const toDate = currSearchParams?.toDate;
      form.setFieldsValue({
        taskDateFilter: currSearchParams?.taskDateFilter,
        fromDate: fromDate ? dayjs(fromDate, dateTimeFormat[0]) : undefined,
        toDate: toDate ? dayjs(toDate, dateTimeFormat[0]) : undefined,
      });
      setIsChooseTime(currSearchParams?.taskDateFilter === '999');
    }
  }, [openPop]);

  const handleChangeSelect = (e) => {
    setIsChooseTime(e === '999');
    form.setFieldsValue({
      fromDate: '',
      toDate: '',
    });
  };

  const handleConfirmPop = (e: any) => {
    const { taskDateFilter, fromDate, toDate } = form.getFieldsValue();
    if (!isChooseTime) {
      const currOption = timeOptions.find(
        (item: any) => item?.value === taskDateFilter,
      );
      const searchParams = {
        page: 1,
        taskDateFilter,
        fromDate: null,
        toDate: null,
      };
      handleChangeSearchParams(searchParams);
      setCurrSearchParams(searchParams);
      setButtonText(currOption?.label);
      setOpenPop(false);
      return;
    }

    if (!fromDate || !toDate) {
      form.validateFields();
      return new Promise((resolve, reject) => {
        reject();
      });
    }
    if (
      !endAfterStart(
        fromDate?.format(dateTimeFormat[0]),
        toDate?.format(dateTimeFormat[0]),
      )
    ) {
      message.error(
        'Thời gian kết thúc phải lớn hơn hoặc bằng thời gian bắt đầu!',
      );
      return new Promise((resolve, reject) => {
        reject();
      });
    }

    const searchParams = {
      page: 1,
      taskDateFilter: null,
      fromDate: fromDate.format(dateTimeFormat[0]),
      toDate: toDate.format(dateTimeFormat[0]),
    };
    handleChangeSearchParams(searchParams);
    setCurrSearchParams({
      ...searchParams,
      taskDateFilter,
    });
    setButtonText(
      `${fromDate.format(dateTimeFormat[0])} - ${toDate.format(dateTimeFormat[0])}`,
    );
    setOpenPop(false);
  };

  const handleCancelPop = () => {
    form.resetFields();
    const mainOption = timeOptions.find(
      (item: any) => item?.metadata === 'mainOption',
    );
    form.setFieldsValue({ taskDateFilter: mainOption.value });
    setIsChooseTime(false);
    // setOpenPop(true);
  };

  useEffect(() => {
    if (categories) {
      const options: Array<{ label: string; value: string }> =
        getOptionsByValues(categories?.taskDateFilterTypeShopCat || []);
      options.push({
        label: 'Thời gian khác',
        value: '999',
      });
      const mainOption = options.find(
        (item: any) => item?.metadata === 'mainOption',
      );
      if (mainOption) {
        form.setFieldsValue({ taskDateFilter: mainOption.value });
        setButtonText(mainOption.label);
        setCurrSearchParams({ taskDateFilter: mainOption.value });
      }
      setTimeOptions(options);
    }
  }, [categories]);
  return {
    buttonText,
    form,
    timeOptions,
    isChooseTime,
    openPop,
    setOpenPop,
    handleConfirmPop,
    handleCancelPop,
    handleChangeSelect,
  };
};
export default useTaskFilter;

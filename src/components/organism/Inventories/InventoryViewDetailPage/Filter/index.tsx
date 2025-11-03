import React from 'react';
import { useIntl } from 'react-intl';

import AppPopConfirm, {
  OnlyIconFilterButtonProps,
} from 'components/atoms/AppPopConfirm';
import IntlMessages from '@crema/utility/IntlMessages';
import AppForm from 'components/atoms/AppForm';
import AppFormItem from 'components/atoms/AppFormItem';
import AppRangePicker from 'components/atoms/AppRangePicker';
import CalendarImg from 'assets/icon/Calendar.png';
import AppSelectAll from 'components/atoms/AppSelectAll';
import AppSearch from 'components/atoms/AppSearch';

import useInventoryDetailFilter from './useFilter';

type PropsTypes = {
  handleChangeSearchParams: (params: any, resetRecord?: boolean) => void;
};
const Filter = (props: PropsTypes) => {
  const { handleChangeSearchParams } = props;
  const {
    isNotication,
    form,
    openPop,
    setOpenPop,
    handleConfirmPop,
    handleCancelPop,
  } = useInventoryDetailFilter(handleChangeSearchParams);
  const { messages } = useIntl();
  return (
    <AppPopConfirm
      isNotication={isNotication}
      openPop={openPop}
      setOpenPop={setOpenPop}
      placement="bottomRight"
      title={<IntlMessages id="common.filter" />}
      description={
        <>
          <AppForm form={form}>
            <AppFormItem
              name="searchText"
              label={<IntlMessages id="common.search" />}
            >
              <AppSearch
                placeholder={messages['common.customertSearchHint'] as string}
              />
            </AppFormItem>
          </AppForm>
        </>
      }
      icon={''}
      okText={'Áp dụng'}
      cancelText="Đặt lại"
      onConfirm={handleConfirmPop}
      onCancel={handleCancelPop}
      buttonProps={OnlyIconFilterButtonProps}
    />
  );
};

export default Filter;

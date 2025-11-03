import React from 'react';
import { useIntl } from 'react-intl';
import { Col, Row } from 'antd';

import AppPopConfirm, {
  OnlyIconFilterButtonProps,
} from 'components/atoms/AppPopConfirm';
import IntlMessages from '@crema/utility/IntlMessages';
import AppForm from 'components/atoms/AppForm';
import AppFormItem from 'components/atoms/AppFormItem';
import AppRangePicker from 'components/atoms/AppRangePicker';
import CalendarImg from 'assets/icon/Calendar.png';
import AppSelectAll from 'components/atoms/AppSelectAll';

import useFunc from './useFunc';

type PropsTypes = {
  handleChangeSearchParams: (params: any, resetRecord?: boolean) => void;
};
const FilterTab3 = (props: PropsTypes) => {
  const { handleChangeSearchParams } = props;
  const {
    form,
    typeOptions,
    openPop,
    setOpenPop,
    defaultValues,
    handleConfirmPop,
    handleCancelPop,
    isNotication,
  } = useFunc(handleChangeSearchParams);
  const { messages } = useIntl();
  return (
    <AppPopConfirm
      openPop={openPop}
      setOpenPop={setOpenPop}
      placement="bottomRight"
      title={<IntlMessages id="common.filter" />}
      description={
        <>
          <AppForm form={form}>
            <Row gutter={[10, 10]}>
              <Col xs={24}>
                <AppFormItem
                  name="types"
                  label={<IntlMessages id="common.type" />}
                >
                  <AppSelectAll
                    form={form}
                    fieldName="types"
                    mode="multiple"
                    options={typeOptions}
                    initialValues={defaultValues.types}
                    placeholder={messages['common.typeHint'] as string}
                  />
                </AppFormItem>
              </Col>
              <Col xs={24}>
                <AppFormItem
                  name="time"
                  label={messages['common.time'] as string}
                >
                  <AppRangePicker
                    suffixIcon={<img src={CalendarImg.src} alt="" />}
                  />
                </AppFormItem>
              </Col>
            </Row>
          </AppForm>
        </>
      }
      icon={''}
      okText={'Áp dụng'}
      cancelText="Đặt lại"
      onConfirm={handleConfirmPop}
      onCancel={handleCancelPop}
      isNotication={isNotication}
      buttonProps={OnlyIconFilterButtonProps}
    />
  );
};

export default FilterTab3;

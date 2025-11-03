import React, { memo } from 'react';
import { useIntl } from 'react-intl';
import { Col, Row } from 'antd';

import AppPopConfirm, {
  OnlyIconFilterButtonProps,
} from 'components/atoms/AppPopConfirm';
import IntlMessages from '@crema/utility/IntlMessages';
import AppForm from 'components/atoms/AppForm';
import AppFormItem from 'components/atoms/AppFormItem';
import AppSelectAll from 'components/atoms/AppSelectAll';
import AppSearch from 'components/atoms/AppSearch';
import { onSearchInventoryWarehouse } from 'redux/actions/InventoryWarehouse';
import AppSelectLoadMore from 'components/atoms/AppSelectLoadMore';

import useFunc from './useFunc';

type PropsTypes = {
  handleChangeSearchParams: (params: any) => void;
};
const FilterTab2 = (props: PropsTypes) => {
  const { handleChangeSearchParams } = props;
  const {
    form,
    defaultValues,
    statusOptions,
    openPop,
    setOpenPop,
    handleConfirmPop,
    handleCancelPop,
    inventoriesTableSearchParams,
    setInventoriesTableSearchParams,
    handleChangeSelect,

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
                  name="searchText"
                  label={messages['common.search'] as string}
                >
                  <AppSearch
                    placeholder={
                      messages['common.inventoriesSearchHint'] as string
                    }
                  />
                </AppFormItem>
              </Col>
              <Col xs={24}>
                <AppFormItem
                  name="inventoryWarehouseCode"
                  label={<IntlMessages id="common.warehouse" />}
                >
                  <AppSelectLoadMore
                    mode="multiple"
                    searchParams={inventoriesTableSearchParams}
                    onGetOptions={onSearchInventoryWarehouse}
                    placeholder={
                      messages['common.inventoryWarehouseHint'] as string
                    }
                    onChange={(e, option) => {
                      handleChangeSelect(e, option, 'inventoryWarehouseCode');
                    }}
                    defaultValue={defaultValues?.inventoryWarehouseCode || []}
                  />
                </AppFormItem>
              </Col>
              <Col xs={24}>
                <AppFormItem
                  name="status"
                  label={messages['common.status'] as string}
                >
                  <AppSelectAll
                    form={form}
                    fieldName="status"
                    options={statusOptions}
                    placeholder={messages['common.statusHint'] as string}
                    mode="multiple"
                    maxTagCount={'responsive'}
                    initialValues={defaultValues?.status}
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

export default memo(FilterTab2);

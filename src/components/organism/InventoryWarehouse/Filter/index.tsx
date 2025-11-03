import { Col, Row } from 'antd';
import { useIntl } from 'react-intl';
import { memo } from 'react';

import AppFormItem from 'components/atoms/AppFormItem';
import AppForm from 'components/atoms/AppForm';
import AppSearch from 'components/atoms/AppSearch';
import AppPopConfirm, {
  FilterButtonProps,
} from 'components/atoms/AppPopConfirm';
import IntlMessages from '@crema/utility/IntlMessages';
import AppSelectAll from 'components/atoms/AppSelectAll';
import AppSelectLoadMore from 'components/atoms/AppSelectLoadMore';
import { onGetForms } from 'redux/actions/Form';

import useFilter from './useFilter';

type PropsTypes = {
  handleChangeSearchParams: (values: any) => void;
};

const InventoryWarehouseFilter = (props: PropsTypes) => {
  const { handleChangeSearchParams } = props;
  const {
    form,
    defaultValues,
    statusOptions,
    formSearchParams,
    openPop,
    setOpenPop,
    handleConfirmPop,
    handleCancelPop,
    isNotication,
    handleChangeSelect,
  } = useFilter(handleChangeSearchParams);
  const { messages } = useIntl();
  return (
    <AppPopConfirm
      destroyTooltipOnHide
      openPop={openPop}
      setOpenPop={setOpenPop}
      placement="bottomRight"
      title={<IntlMessages id="common.filter" />}
      description={
        <>
          <AppForm form={form}>
            <Row gutter={[12, 12]}>
              <Col xs={24}>
                <AppFormItem
                  name="searchText"
                  label={messages['common.search'] as string}
                >
                  <AppSearch
                    placeholder={
                      messages['common.inventoryWarehouseSearchHint'] as string
                    }
                  />
                </AppFormItem>
              </Col>
              <Col xs={24}>
                <AppFormItem
                  name="forms"
                  label={messages['common.form'] as string}
                >
                  <AppSelectLoadMore
                    mode="multiple"
                    onGetOptions={onGetForms}
                    searchParams={formSearchParams}
                    placeholder={messages['common.formHint'] as string}
                    defaultValue={defaultValues?.forms}
                    onChange={(e, option) => {
                      handleChangeSelect(e, option, 'forms');
                    }}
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
                    initialValues={defaultValues?.status}
                    mode="multiple"
                    options={statusOptions}
                    placeholder={messages['common.statusHint'] as string}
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
      buttonProps={FilterButtonProps}
    />
  );
};
export default memo(InventoryWarehouseFilter);

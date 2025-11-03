import { useIntl } from 'react-intl';
import { Col, Row } from 'antd';

import AppForm from 'components/atoms/AppForm';
import AppFormItem from 'components/atoms/AppFormItem';
import AppSearch from 'components/atoms/AppSearch';
import AppPopConfirm from 'components/atoms/AppPopConfirm';
import AppSelect from 'components/atoms/AppSelect';
import IntlMessages from '@crema/utility/IntlMessages';
import { onSearchInventoryWarehouse } from 'redux/actions/InventoryWarehouse';
import { onSearchSalesPrograms } from 'redux/actions/SalesPrograms';
import AppSelectLoadMore from 'components/atoms/AppSelectLoadMore';

import useSalesTransactionFilter from './useSalesTransactionFilter';

type TransactionManagemnetFilterProps = {
  handleChangeSearchParams: (params: any) => void;
};

const SalesTransactionFilter = (props: TransactionManagemnetFilterProps) => {
  const { handleChangeSearchParams } = props;
  const { messages } = useIntl();
  const {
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
  } = useSalesTransactionFilter(handleChangeSearchParams);
  return (
    <AppPopConfirm
      destroyTooltipOnHide // Reload when reopen popup
      openPop={popOpen}
      setOpenPop={setPopOpen}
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
                    // onSearch={handleSearch}
                    placeholder={
                      messages['common.inventoriesSearchHint'] as string
                    }
                  />
                </AppFormItem>
              </Col>
              <Col xs={24}>
                <AppFormItem
                  name="salesProgramCode"
                  label={messages['common.salesProgram'] as string}
                >
                  <AppSelectLoadMore
                    searchParams={salesProgramsSearchParams}
                    onGetOptions={onSearchSalesPrograms}
                    placeholder={
                      messages['common.salesProgramNameSelectHint'] as string
                    }
                    mode="multiple"
                    maxTagCount={'responsive'}
                  />
                </AppFormItem>
              </Col>
              <Col xs={24}>
                <AppFormItem
                  name="inventoryWarehouseCode"
                  label={messages['common.warehouse'] as string}
                >
                  <AppSelectLoadMore
                    searchParams={warehouseSearchParams}
                    onGetOptions={onSearchInventoryWarehouse}
                    mode="multiple"
                    placeholder={
                      messages['common.inventoryWarehouseHint'] as string
                    }
                    maxTagCount={'responsive'}
                  />
                </AppFormItem>
              </Col>
              <Col xs={24}>
                <AppFormItem
                  name="status"
                  label={messages['common.status'] as string}
                >
                  <AppSelect
                    options={statusOptions}
                    placeholder={messages['common.statusHint'] as string}
                    mode="multiple"
                    maxTagCount={'responsive'}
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
      onConfirm={handleSubmitPopup}
      onCancel={handleCancelPopup}
    />
  );
};
export default SalesTransactionFilter;

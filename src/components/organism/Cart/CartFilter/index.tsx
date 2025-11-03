import { useIntl } from 'react-intl';
import { Col, Flex, Row } from 'antd';

import AppForm from 'components/atoms/AppForm';
import AppSearch from 'components/atoms/AppSearch';
import AppFormItem from 'components/atoms/AppFormItem';
import IntlMessages from '@crema/utility/IntlMessages';
import AppPopConfirm, {
  FilterButtonProps,
} from 'components/atoms/AppPopConfirm';
import { onSearchInventoryWarehouse } from 'redux/actions/InventoryWarehouse';
import AppSelectLoadMore from 'components/atoms/AppSelectLoadMore';
import { onGetForms } from 'redux/actions/Form';
import SelectWithCheckbox from 'components/atoms/SelectWithCheckbox';
import AppText from 'components/atoms/AppText';

import useCartFilter from './useCartFilter';

type CartFilterProps = {
  handleChangeSearchParams?: (params: any) => void;
};
const CartFilter = (props: CartFilterProps) => {
  const { messages } = useIntl();

  const { handleChangeSearchParams } = props;
  const {
    form,
    defaultValues,
    openPop,
    setOpenPop,

    handleConfirmPop,
    handleCancelPop,

    formSearchParams,
    warehouseSearchParams,
    handleChangeSelect,
    isNotication,
    handleChangeForm,

    advanceForm,
    advanceOptions,
    selectedItems,
    disabledAdvanceForm,
    setSelectedItems,
    handleClearAdvanceForm,
  } = useCartFilter(handleChangeSearchParams);

  return (
    <AppPopConfirm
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
                    placeholder={messages['common.productSearchHint'] as string}
                  />
                </AppFormItem>
              </Col>
              <Col xs={24}>
                <AppFormItem
                  name="inventoryWarehouseCode"
                  label={messages['common.warehouse'] as string}
                >
                  <AppSelectLoadMore
                    mode="multiple"
                    searchParams={warehouseSearchParams}
                    onGetOptions={onSearchInventoryWarehouse}
                    placeholder={
                      messages['common.inventoryWarehouseHint'] as string
                    }
                    onChange={(e, option) => {
                      handleChangeSelect(e, option, 'inventoryWarehouseCode');
                    }}
                    defaultValue={
                      defaultValues?.inventoryWarehouseCode == -1
                        ? []
                        : defaultValues?.inventoryWarehouseCode
                    }
                  />
                </AppFormItem>
              </Col>
              <Col xs={24}>
                <AppFormItem
                  name="formCodes"
                  label={messages['common.form'] as string}
                >
                  <AppSelectLoadMore
                    searchParams={formSearchParams}
                    onGetOptions={onGetForms}
                    placeholder={messages['common.formHint'] as string}
                    onChange={handleChangeForm}
                  />
                </AppFormItem>
              </Col>
              <Col xs={24}>
                <Flex justify="space-between" gap={8}>
                  <div>
                    <AppText strong>Điều kiện lọc nâng cao</AppText>
                    <AppText type="secondary">{` (theo biểu mẫu)`}</AppText>
                  </div>
                  <AppText
                    onClick={handleClearAdvanceForm}
                    style={{
                      cursor: 'pointer',
                      color: '#316585',
                      fontWeight: 500,
                    }}
                  >
                    Xóa điều kiện lọc
                  </AppText>
                </Flex>

                <SelectWithCheckbox
                  disabled={disabledAdvanceForm}
                  form={advanceForm}
                  options={advanceOptions}
                  selectedItems={selectedItems}
                  setSelectedItems={setSelectedItems}
                />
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
export default CartFilter;

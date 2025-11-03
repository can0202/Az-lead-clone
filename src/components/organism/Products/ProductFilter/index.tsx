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
import AppSelectAll from 'components/atoms/AppSelectAll';
import AppRangePicker from 'components/atoms/AppRangePicker';
import { onSearchEmployeesDetail } from 'redux/actions/Employees';
import OptionEmployeeRender from 'components/molecules/OptionEmployeeRender';
import AppText from 'components/atoms/AppText';
import SelectWithCheckbox from 'components/atoms/SelectWithCheckbox';

import useProductFilter from './useProductFilter';

type ProductFilterProps = {
  handleChangeSearchParams?: (params: any) => void;
};
const ProductFilter = (props: ProductFilterProps) => {
  const { messages } = useIntl();

  const { handleChangeSearchParams } = props;
  const {
    form,
    defaultValues,
    openPop,
    setOpenPop,
    handleConfirmPop,
    handleCancelPop,
    statusOptions,
    formSearchParams,
    warehouseSearchParams,
    createBySearchParams,
    handleChangeSelect,
    isNotication,

    advanceForm,
    advanceOptions,
    selectedItems,
    disabledAdvanceForm,
    setSelectedItems,
    handleChangeForm,
    handleClearAdvanceForm,
  } = useProductFilter(handleChangeSearchParams);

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
                  name="createdBy"
                  label={messages['common.creator'] as string}
                >
                  <AppSelectLoadMore
                    mode="multiple"
                    onGetOptions={onSearchEmployeesDetail}
                    searchParams={createBySearchParams}
                    placeholder={messages['common.creatorHint'] as string}
                    optionRender={(option) => (
                      <OptionEmployeeRender option={option} />
                    )}
                    onChange={(e, option) => {
                      handleChangeSelect(e, option, 'createdBy');
                    }}
                    defaultValue={defaultValues?.createdBy}
                  />
                </AppFormItem>
              </Col>
              <Col xs={24}>
                <AppFormItem
                  name="createdDate"
                  label={messages['common.createdDate'] as string}
                >
                  <AppRangePicker placeholder={['dd/mm/yyyy', 'dd/mm/yyyy']} />
                </AppFormItem>
              </Col>
              <Col xs={24}>
                <AppFormItem
                  name="approveStatus"
                  label={messages['common.status'] as string}
                >
                  <AppSelectAll
                    form={form}
                    fieldName="approveStatus"
                    initialValues={defaultValues?.approveStatus}
                    mode="multiple"
                    options={statusOptions}
                    placeholder={messages['common.statusHint'] as string}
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
export default ProductFilter;

import { useIntl } from 'react-intl';
import { Card, Col, Flex, Row } from 'antd';
import { PlusOutlined } from '@ant-design/icons';

import AppFormItem from 'components/atoms/AppFormItem';
import AppSearch from 'components/atoms/AppSearch';
import AppPopConfirm, {
  OnlyIconFilterButtonProps,
} from 'components/atoms/AppPopConfirm';
import IntlMessages from '@crema/utility/IntlMessages';
import AppForm from 'components/atoms/AppForm';
import AppSelectAll from 'components/atoms/AppSelectAll';
import AppText from 'components/atoms/AppText';
import SelectWithCheckbox from 'components/atoms/SelectWithCheckbox';

import useInventoriesFilter from './useInventoriesFilter';

type PropsTypes = {
  warehouseRecord: any;
  handleChangeSearchParam: (values: any) => void;
};

const InventoriesFilter = (props: PropsTypes) => {
  const { messages } = useIntl();
  const { warehouseRecord, handleChangeSearchParam } = props;
  const {
    isNotication,
    form,
    advanceForm,
    statusOptions,
    handleSubmitForm,
    openPop,
    setOpenPop,
    handleCancelPop,
    defaultValues,
    advanceOptions,
    setAdvanceOptions,
    selectedItems,
    setSelectedItems,
    handleClearAdvanceForm,
  } = useInventoriesFilter(warehouseRecord, handleChangeSearchParam);

  return (
    <AppPopConfirm
      openPop={openPop}
      setOpenPop={setOpenPop}
      placement="topRight"
      title={<IntlMessages id="common.filter" />}
      destroyTooltipOnHide
      description={
        <AppForm form={form}>
          <Row gutter={[0, 12]}>
            <Col xs={24}>
              <AppFormItem
                name="searchText"
                label={<IntlMessages id="common.search" />}
              >
                <AppSearch
                  placeholder={
                    messages['common.inventoriesSearchHint'] as string
                  }
                  maxLength={255}
                />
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
              <Card
                style={{
                  border: '1px solid #CED3D9',
                  borderRadius: '12px',
                }}
                styles={{
                  body: {
                    padding: '12px',
                  },
                }}
              >
                <Flex justify="space-between" style={{ marginBottom: 8 }}>
                  <AppText strong>Điều kiện lọc nâng cao</AppText>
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
                  disabled={false}
                  form={advanceForm}
                  options={advanceOptions}
                  selectedItems={selectedItems}
                  setSelectedItems={setSelectedItems}
                />
              </Card>
            </Col>
          </Row>
        </AppForm>
      }
      icon={''}
      okText={'Áp dụng'}
      cancelText="Đặt lại"
      onConfirm={handleSubmitForm}
      onCancel={handleCancelPop}
      isNotication={isNotication}
      buttonProps={OnlyIconFilterButtonProps}
      style={{
        maxHeight: 200,
      }}
    />
  );
};
export default InventoriesFilter;

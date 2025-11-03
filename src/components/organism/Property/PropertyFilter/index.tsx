import { Col, Row } from 'antd';
import { useIntl } from 'react-intl';

import AppForm from 'components/atoms/AppForm';
import AppFormItem from 'components/atoms/AppFormItem';
import AppPopConfirm, {
  FilterButtonProps,
} from 'components/atoms/AppPopConfirm';
import AppSearch from 'components/atoms/AppSearch';
import IntlMessages from '@crema/utility/IntlMessages';
import AppSelectAll from 'components/atoms/AppSelectAll';

import usePropertyFilter from './usePropertyFilter';
type PropertyFilterProps = {
  handleChangeSearchParams: (params: any, resetRecord?: boolean) => void;
};
const PropertyFilter = (props: PropertyFilterProps) => {
  const { handleChangeSearchParams } = props;

  const {
    isNotification,
    form,
    handleSearch,
    openPop,
    setOpenPop,
    searchParams,
    handleConfirmPop,
    handleCancelPop,
    dataTypeOptions,
    statusOptions,
    dataOptions,
  } = usePropertyFilter(handleChangeSearchParams);
  const { messages } = useIntl();

  return (
    <Row gutter={[16, 0]} align={'bottom'} justify={'center'}>
      <Col flex={'none'}>
        <AppPopConfirm
          isNotication={isNotification}
          destroyTooltipOnHide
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
                        // onSearch={(e) => handleSearch(e)}
                        placeholder={
                          messages['common.propertySearchHint'] as string
                        }
                      />
                    </AppFormItem>
                  </Col>
                  <Col xs={24}>
                    <AppFormItem
                      name="isSystem"
                      label={messages['common.data'] as string}
                    >
                      <AppSelectAll
                        form={form}
                        fieldName="isSystem"
                        maxTagCount={'responsive'}
                        initialValues={searchParams?.isSystem}
                        options={dataOptions}
                        placeholder={messages['common.dataHint'] as string}
                        mode="multiple"
                      />
                    </AppFormItem>
                  </Col>
                  <Col xs={24}>
                    <AppFormItem
                      name="dataTypeCode"
                      label={messages['common.dataType'] as string}
                    >
                      <AppSelectAll
                        form={form}
                        fieldName="dataTypeCode"
                        maxTagCount={'responsive'}
                        initialValues={searchParams?.dataTypeCode}
                        options={dataTypeOptions}
                        placeholder={messages['common.dataTypeHint'] as string}
                        mode="multiple"
                      />
                    </AppFormItem>
                  </Col>
                  <Col xs={24}>
                    <AppFormItem
                      name="usedStatus"
                      label={messages['common.status'] as string}
                    >
                      <AppSelectAll
                        form={form}
                        fieldName="usedStatus"
                        maxTagCount={'responsive'}
                        initialValues={searchParams?.usedStatus}
                        options={statusOptions}
                        placeholder={messages['common.statusHint'] as string}
                        mode="multiple"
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
          buttonProps={FilterButtonProps}
        />
      </Col>
    </Row>
  );
};
export default PropertyFilter;

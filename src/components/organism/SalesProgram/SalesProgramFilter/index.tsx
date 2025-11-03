import { Col, Row } from 'antd';
import { useIntl } from 'react-intl';

import AppForm from 'components/atoms/AppForm';
import AppFormItem from 'components/atoms/AppFormItem';
import AppPopConfirm from 'components/atoms/AppPopConfirm';
import CalendarImg from 'assets/icon/Calendar.png';
import AppSearch from 'components/atoms/AppSearch';
import AppRangePicker from 'components/atoms/AppRangePicker';
import IntlMessages from '@crema/utility/IntlMessages';
import AppSelectAll from 'components/atoms/AppSelectAll';

import useSalesProgramsFilter from './useSalesProgramsFilter';
type SalesProgramFilterProps = {
  handleChangeSearchParams: (params: any, resetRecord?: boolean) => void;
};
const SalesProgramFilter = (props: SalesProgramFilterProps) => {
  const { handleChangeSearchParams } = props;

  const {
    form,
    searchParams,
    statusOptions,
    handleSearch,
    openPop,
    setOpenPop,
    handleConfirmPop,
    handleCancelPop,
  } = useSalesProgramsFilter(handleChangeSearchParams);
  const { messages } = useIntl();

  return (
    <Row gutter={[16, 0]} align={'bottom'} justify={'center'}>
      <Col flex={'none'}>
        <AppPopConfirm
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
                        // onSearch={handleSearch}
                        placeholder={
                          messages[
                            'common.salesProgramDetailSearchHint'
                          ] as string
                        }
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
                  <Col xs={24}>
                    <AppFormItem
                      name="status"
                      label={messages['common.status'] as string}
                    >
                      <AppSelectAll
                        form={form}
                        fieldName="status"
                        maxTagCount={'responsive'}
                        initialValues={searchParams?.status}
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
        />
      </Col>
    </Row>
  );
};
export default SalesProgramFilter;

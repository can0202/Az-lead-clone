import { Col, Row } from 'antd';
import { useIntl } from 'react-intl';

import AppForm from 'components/atoms/AppForm';
import AppFormItem from 'components/atoms/AppFormItem';
import AppSearch from 'components/atoms/AppSearch';
import AppPopConfirm, {
  OnlyIconFilterButtonProps,
} from 'components/atoms/AppPopConfirm';
import IntlMessages from '@crema/utility/IntlMessages';
import AppSelectAll from 'components/atoms/AppSelectAll';

import useDepartmentDetailFilter from './useSalesProgramDetailFilter';

type DepartmentDetailFilterProps = {
  currentRecord: any;
  handleChangeSearchParams: (params: any) => void;
};

const DepartmentDetailFilter = (props: DepartmentDetailFilterProps) => {
  const { currentRecord, handleChangeSearchParams } = props;
  const { messages } = useIntl();
  const {
    isNotification,
    form,
    searchParams,
    openPop,
    setOpenPop,
    handleConfirmPop,
    handleCancelPop,
    roleOptions,
    statusOptions,
  } = useDepartmentDetailFilter(currentRecord, handleChangeSearchParams);

  return (
    <Row gutter={[16, 16]} align={'middle'} justify={'space-between'}>
      <Col flex={'none'}>
        <AppPopConfirm
          isNotication={isNotification}
          destroyTooltipOnHide
          openPop={openPop}
          setOpenPop={setOpenPop}
          placement="bottomLeft"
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
                          messages['common.employeeSearchHint'] as string
                        }
                      />
                    </AppFormItem>
                  </Col>
                  <Col xs={24}>
                    <AppFormItem
                      name="positions"
                      label={messages['common.position'] as string}
                    >
                      <AppSelectAll
                        form={form}
                        fieldName="positions"
                        initialValues={searchParams?.positions}
                        mode="multiple"
                        options={roleOptions}
                        placeholder={messages['common.positionHint'] as string}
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
                        initialValues={searchParams?.status}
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
          buttonProps={OnlyIconFilterButtonProps}
        />
      </Col>
    </Row>
  );
};
export default DepartmentDetailFilter;

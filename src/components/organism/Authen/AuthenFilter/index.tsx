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

import useFunc from './useFunc';
type RolesFilterProps = {
  handleChangeSearchParams: (params: any) => void;
};
const AuthenFilter = (props: RolesFilterProps) => {
  const { handleChangeSearchParams } = props;

  const {
    isNotification,
    form,
    defaultValues,
    openPop,
    setOpenPop,
    handleConfirmPop,
    handleCancelPop,
    statusOptions,
  } = useFunc(handleChangeSearchParams);
  const { messages } = useIntl();

  return (
    <AppPopConfirm
      openPop={openPop}
      setOpenPop={setOpenPop}
      placement="bottomRight"
      destroyTooltipOnHide
      isNotication={isNotification}
      title={<IntlMessages id="common.filter" />}
      description={
        <>
          <AppForm form={form}>
            <Row gutter={[0, 10]}>
              <Col xs={24}>
                <AppFormItem
                  name="searchText"
                  label={messages['common.search'] as string}
                >
                  <AppSearch
                    // onSearch={(e) => handleSearch(e)}
                    placeholder={messages['common.rolesSearchHint'] as string}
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
                    initialValues={defaultValues?.status}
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
  );
};
export default AuthenFilter;

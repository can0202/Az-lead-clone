import { useIntl } from 'react-intl';
import { Col, Row } from 'antd';

import AppForm from 'components/atoms/AppForm';
import AppFormItem from 'components/atoms/AppFormItem';
import AppPopConfirm, {
  FilterButtonProps,
} from 'components/atoms/AppPopConfirm';
import AppSearch from 'components/atoms/AppSearch';
import IntlMessages from '@crema/utility/IntlMessages';
import AppSelectAll from 'components/atoms/AppSelectAll';

import useFormFilter from './useFormFilter';
type FormFilterProps = {
  handleChangeSearchParams: (params: any) => void;
};
const FormFilter = (props: FormFilterProps) => {
  const { handleChangeSearchParams } = props;

  const {
    isNotication,
    form,
    initialValues,
    openPop,
    setOpenPop,
    handleConfirmPop,
    handleCancelPop,
    statusOptions,
  } = useFormFilter(handleChangeSearchParams);
  const { messages } = useIntl();

  return (
    <>
      <AppPopConfirm
        isNotication={isNotication}
        openPop={openPop}
        setOpenPop={setOpenPop}
        placement="bottomRight"
        title={<IntlMessages id="common.filter" />}
        description={
          <AppForm form={form}>
            <Row gutter={[12, 12]}>
              <Col xs={24}>
                <AppFormItem
                  name="searchText"
                  label={messages['common.search'] as string}
                >
                  <AppSearch
                    // onSearch={(e) => handleSearch(e)}
                    placeholder={messages['common.formSearchHint'] as string}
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
                    initialValues={initialValues?.status}
                    options={statusOptions}
                    placeholder={messages['common.statusHint'] as string}
                    mode="multiple"
                  />
                </AppFormItem>
              </Col>
            </Row>
          </AppForm>
        }
        icon={''}
        okText={'Áp dụng'}
        cancelText="Đặt lại"
        onConfirm={handleConfirmPop}
        onCancel={handleCancelPop}
        buttonProps={FilterButtonProps}
      />
    </>
  );
};
export default FormFilter;

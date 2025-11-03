import { Col, Row } from 'antd';
import { useIntl } from 'react-intl';

import AppFormItem from 'components/atoms/AppFormItem';
import AppForm from 'components/atoms/AppForm';
import AppSearch from 'components/atoms/AppSearch';
import AppPopConfirm, {
  FilterButtonProps,
} from 'components/atoms/AppPopConfirm';
import IntlMessages from '@crema/utility/IntlMessages';
import ObjectHelper from 'utils/ObjectHelper';

import useFunc from './useFunc';

type PropsTypes = {
  searchParams: any;
  onSubmitForm: (values: any, resetRecord: boolean) => void;
};

const DepartmentFilter = (props: PropsTypes) => {
  const { searchParams, onSubmitForm } = props;
  const { form, openPop, setOpenPop, handleConfirmPop, handleCancelPop } =
    useFunc(onSubmitForm);
  const { messages } = useIntl();
  const isNotication = ObjectHelper.isEmpty(searchParams, ['page', 'pageSize']);
  return (
    <Row gutter={[10, 0]} align={'bottom'} justify={'center'}>
      <Col flex={'none'}>
        <AppPopConfirm
          isNotication={!isNotication}
          openPop={openPop}
          setOpenPop={setOpenPop}
          placement="bottomRight"
          title={<IntlMessages id="common.filter" />}
          description={
            <>
              <AppForm form={form}>
                <AppFormItem
                  name="searchText"
                  label={messages['common.search'] as string}
                >
                  <AppSearch
                    placeholder={
                      messages['common.departmentSearchHint'] as string
                    }
                  />
                </AppFormItem>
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
export default DepartmentFilter;

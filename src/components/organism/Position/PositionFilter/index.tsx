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

import usePositionFilter from './usePositionFilter';

type JPositionFilterProps = {
  handleChangeSearchParams: (params: any) => void;
};
const PositionFilter = (props: JPositionFilterProps) => {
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
  } = usePositionFilter(handleChangeSearchParams);
  const { messages } = useIntl();

  return (
    <Row gutter={[16, 0]} align={'bottom'} justify={'center'}>
      <Col flex={'none'}>
        <AppPopConfirm
          isNotication={isNotication}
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
                        placeholder={
                          messages['common.jobTitleSearchHint'] as string
                        }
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
                        options={statusOptions}
                        initialValues={initialValues?.usedStatus}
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
export default PositionFilter;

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

import useProjectFilter from './useProjectFilter';
type ProjectFilterProps = {
  handleChangeSearchParams: (params: any) => void;
};
const ProjectFilter = (props: ProjectFilterProps) => {
  const { handleChangeSearchParams } = props;
  const {
    isNotification,
    form,
    initialValues,
    openPop,
    setOpenPop,
    handleConfirmPop,
    handleCancelPop,
    statusOptions,
    workFlowOptions,
  } = useProjectFilter(handleChangeSearchParams);
  const { messages } = useIntl();

  return (
    <Row gutter={[16, 0]} align={'bottom'} justify={'center'}>
      <Col flex={'none'}>
        <AppPopConfirm
          isNotication={isNotification}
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
                          messages['common.projectSearchHint'] as string
                        }
                      />
                    </AppFormItem>
                  </Col>
                  <Col xs={24}>
                    <AppFormItem
                      name="workFlow"
                      label={messages['common.workflow'] as string}
                    >
                      <AppSelectAll
                        form={form}
                        fieldName="workFlow"
                        maxTagCount={'responsive'}
                        initialValues={initialValues?.workFlow}
                        options={workFlowOptions}
                        placeholder={messages['common.workflowHint'] as string}
                        mode="multiple"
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
export default ProjectFilter;

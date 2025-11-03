import { useIntl } from 'react-intl';
import { Col, Row } from 'antd';

import AppForm from 'components/atoms/AppForm';
import AppFormItem from 'components/atoms/AppFormItem';
import AppPopConfirm, {
  OnlyIconFilterButtonProps,
} from 'components/atoms/AppPopConfirm';
import AppSearch from 'components/atoms/AppSearch';
import IntlMessages from '@crema/utility/IntlMessages';
import {
  onGetEmployees,
  onSearchEmployeesDetail,
} from 'redux/actions/Employees';
import AppRangePicker from 'components/atoms/AppRangePicker';
import { dateTimeFormat } from 'shared/constants/AppConst';
import { onSearchWorkflowDetail } from 'redux/actions/Workflow';
import AppSelectLoadMore from 'components/atoms/AppSelectLoadMore';
import OptionRender from 'components/molecules/OptionRender';
import OptionEmployeeRender from 'components/molecules/OptionEmployeeRender';

import useTaskFilterDetail from './useTaskFilter';
type TaskFilterDetailProps = {
  record: any;
  handleChangeSearchParams: (params: any) => void;
};
const TaskFilterDetail = (props: TaskFilterDetailProps) => {
  const { record, handleChangeSearchParams } = props;
  const {
    defaultValues,
    form,
    openPop,
    setOpenPop,
    handleConfirmPop,
    handleCancelPop,

    assigneesSearchParams,
    setAssigneesSearchParams,

    statusSearchParams,
    setStatusSearchParams,

    isNotication,
    handleChangeSelect,
  } = useTaskFilterDetail(handleChangeSearchParams);
  const { messages } = useIntl();

  return (
    <Row gutter={[16, 0]} align={'bottom'} justify={'center'}>
      <Col flex={'none'}>
        <AppPopConfirm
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
                        placeholder={
                          messages['common.taskSearchHint'] as string
                        }
                      />
                    </AppFormItem>
                  </Col>
                  <Col xs={24}>
                    <AppFormItem
                      name="status"
                      label={messages['common.status'] as string}
                    >
                      <AppSelectLoadMore
                        searchParams={{
                          ...statusSearchParams,
                          taskCode: record?.code,
                          projectCode: record?.project?.code,
                        }}
                        onGetOptions={onSearchWorkflowDetail}
                        placeholder={messages['common.statusHint'] as string}
                        mode="multiple"
                      />
                    </AppFormItem>
                  </Col>
                  <Col xs={24}>
                    <AppFormItem
                      name="assignees"
                      label={messages['common.assignees'] as string}
                    >
                      <AppSelectLoadMore
                        searchParams={assigneesSearchParams}
                        onGetOptions={onSearchEmployeesDetail}
                        placeholder={messages['common.assigneesHint'] as string}
                        mode="multiple"
                        optionRender={(option) => (
                          <OptionEmployeeRender option={option} />
                        )}
                        defaultValue={defaultValues?.assignees}
                        onChange={(e, option) => {
                          handleChangeSelect(e, option, 'assignees');
                        }}
                      />
                    </AppFormItem>
                  </Col>
                  <Col xs={24}>
                    <AppFormItem
                      name="time"
                      label={messages['common.time'] as string}
                    >
                      <AppRangePicker
                        allowClear={true}
                        showNow={false}
                        format={dateTimeFormat[0]}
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
          isNotication={isNotication}
          buttonProps={OnlyIconFilterButtonProps}
        />
      </Col>
    </Row>
  );
};
export default TaskFilterDetail;

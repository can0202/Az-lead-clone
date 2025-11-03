import { Col, Row, Tooltip } from 'antd';
import { useIntl } from 'react-intl';
import Image from 'next/image';

import AppForm from 'components/atoms/AppForm';
import AppFormItem from 'components/atoms/AppFormItem';
import AppPopConfirm, {
  FilterButtonProps,
} from 'components/atoms/AppPopConfirm';
import AppSearch from 'components/atoms/AppSearch';
import IntlMessages from '@crema/utility/IntlMessages';
import AppSelectAll from 'components/atoms/AppSelectAll';
import { onSearchEmployeesDetail } from 'redux/actions/Employees';
import { onGetCustomerList } from 'redux/actions/Customer';
import OptionRender from 'components/molecules/OptionRender';
import InfoIcon from 'assets/icon/info.svg';
import { onGetJobTypes } from 'redux/actions/JobType';
import AppSelectLoadMore from 'components/atoms/AppSelectLoadMore';
import NotYetUpdatedLabel from 'components/molecules/NotYetUpdatedLabel';
import OptionEmployeeRender from 'components/molecules/OptionEmployeeRender';

import useTaskFilter from './useTaskFilter';
type TaskFilterProps = {
  projectCode: string;
  searchParams: any;
  handleChangeSearchParams: (params: any) => void;
};
const TaskFilter = (props: TaskFilterProps) => {
  const { projectCode, handleChangeSearchParams } = props;

  const {
    statusOptions,
    draftCheckedValues,
    form,
    defaultValues,
    openPop,
    setOpenPop,
    handleConfirmPop,
    handleCancelPop,

    assigneesSearchParams,

    reportersSearchParams,

    stickyOptions,
    priorityOptions,

    createBySearchParams,

    jobTypeSearchParams,

    relatedCustomersSearchParams,

    isNotication,
    handleChangeSelect,
    handleChangeLabelCheckbox,
  } = useTaskFilter(projectCode, handleChangeSearchParams);
  const { messages } = useIntl();
  return (
    <AppPopConfirm
      openPop={openPop}
      setOpenPop={setOpenPop}
      placement="bottomRight"
      title={<IntlMessages id="common.filter" />}
      description={
        <>
          <AppForm form={form}>
            <Row gutter={[10, 10]}>
              <Col xs={24} md={12}>
                <AppFormItem
                  name="searchText"
                  label={messages['common.search'] as string}
                >
                  <AppSearch
                    placeholder={messages['common.taskSearchHint'] as string}
                  />
                </AppFormItem>
              </Col>
              <Col xs={24} md={12}>
                <AppFormItem
                  name="status"
                  label={
                    <Row gutter={[4, 4]} align="middle">
                      <Col>{messages['common.status'] as string}</Col>
                      <Col style={{ display: 'flex', alignItems: 'center' }}>
                        <Tooltip
                          overlayClassName="filter-ant-tooltip"
                          title={
                            'Trạng thái chỉ được chọn khi đã chọn dự án cụ thể'
                          }
                          color="#316585"
                        >
                          <Image
                            src={InfoIcon}
                            loading="lazy"
                            alt="info"
                            style={{
                              cursor: 'pointer',
                              width: '18px',
                            }}
                          />
                        </Tooltip>
                      </Col>
                    </Row>
                  }
                >
                  <AppSelectAll
                    form={form}
                    mode="multiple"
                    fieldName="status"
                    disabled={projectCode ? false : true}
                    options={statusOptions}
                    placeholder={messages['common.statusHint'] as string}
                    initialValues={defaultValues?.status}
                  />
                </AppFormItem>
              </Col>
              <Col xs={24} md={12}>
                <AppFormItem
                  name="createdBy"
                  label={messages['common.jobAssigner'] as string}
                >
                  <AppSelectLoadMore
                    mode="multiple"
                    onGetOptions={onSearchEmployeesDetail}
                    searchParams={createBySearchParams}
                    placeholder={messages['common.jobAssignerHint'] as string}
                    optionRender={(option) => (
                      <OptionEmployeeRender option={option} isFilter={true} />
                    )}
                    onChange={(e, option) => {
                      handleChangeSelect(e, option, 'createdBy');
                    }}
                    defaultValue={defaultValues?.createdBy}
                  />
                </AppFormItem>
              </Col>
              <Col xs={24} md={12}>
                <AppFormItem
                  fullWidth={true}
                  name="assignees"
                  label={messages['common.assignees'] as string}
                  // label={
                  //   <NotYetUpdatedLabel
                  //     labelId={'common.assignees'}
                  //     fieldName="assignees"
                  //     checked={draftCheckedValues?.assignees}
                  //     onChange={(e) =>
                  //       handleChangeLabelCheckbox(e, 'assignees')
                  //     }
                  //   />
                  // }
                >
                  <AppSelectLoadMore
                    mode="multiple"
                    disabled={draftCheckedValues?.assignees}
                    searchParams={assigneesSearchParams}
                    onGetOptions={onSearchEmployeesDetail}
                    placeholder={messages['common.assigneesHint'] as string}
                    optionRender={(option) => (
                      <OptionEmployeeRender option={option} isFilter={true} />
                    )}
                    onChange={(e, option) => {
                      handleChangeSelect(e, option, 'assignees');
                    }}
                    defaultValue={
                      defaultValues?.assignees == -1
                        ? []
                        : defaultValues?.assignees
                    }
                  />
                </AppFormItem>
              </Col>
              <Col xs={24} md={12}>
                <AppFormItem
                  fullWidth={true}
                  name="reporters"
                  // label={
                  //   <NotYetUpdatedLabel
                  //     labelId={'common.reporters'}
                  //     fieldName="reporters"
                  //     checked={draftCheckedValues?.reporters}
                  //     onChange={(e) =>
                  //       handleChangeLabelCheckbox(e, 'reporters')
                  //     }
                  //   />
                  // }
                  label={messages['common.reporters'] as string}
                >
                  <AppSelectLoadMore
                    mode="multiple"
                    disabled={draftCheckedValues?.reporters}
                    searchParams={reportersSearchParams}
                    onGetOptions={onSearchEmployeesDetail}
                    placeholder={messages['common.reportersHint'] as string}
                    optionRender={(option) => (
                      <OptionEmployeeRender option={option} isFilter={true} />
                    )}
                    onChange={(e, option) => {
                      handleChangeSelect(e, option, 'reporters');
                    }}
                    defaultValue={
                      defaultValues?.reporters == -1
                        ? []
                        : defaultValues?.reporters
                    }
                  />
                </AppFormItem>
              </Col>

              <Col xs={24} md={12}>
                <AppFormItem
                  name="priorities"
                  label={messages['common.priority'] as string}
                >
                  <AppSelectAll
                    form={form}
                    fieldName="priorities"
                    options={priorityOptions}
                    placeholder={messages['common.priorityHint'] as string}
                    mode="multiple"
                    initialValues={defaultValues?.priorities}
                  />
                </AppFormItem>
              </Col>
              <Col xs={24} md={12}>
                <AppFormItem
                  name="jobTypes"
                  label={messages['common.jobType'] as string}
                >
                  <AppSelectLoadMore
                    mode="multiple"
                    onGetOptions={onGetJobTypes}
                    searchParams={jobTypeSearchParams}
                    placeholder={messages['common.jobTypeHint'] as string}
                    onChange={(e, option) => {
                      handleChangeSelect(e, option, 'jobTypes');
                    }}
                    defaultValue={defaultValues?.jobTypes}
                    hasOtherOptions={true}
                  />
                </AppFormItem>
              </Col>

              <Col xs={24} md={12}>
                <AppFormItem
                  fullWidth={true}
                  name="customers"
                  label={messages['common.relatedCustomers'] as string}
                  // label={
                  //   <NotYetUpdatedLabel
                  //     labelId={'common.relatedCustomers'}
                  //     fieldName="customers"
                  //     checked={draftCheckedValues?.customers}
                  //     onChange={handleChangeLabelCheckbox}
                  //   />
                  // }
                >
                  <AppSelectLoadMore
                    disabled={draftCheckedValues?.customers}
                    onGetOptions={onGetCustomerList}
                    searchParams={relatedCustomersSearchParams}
                    placeholder={
                      messages['common.relatedCustomersHint'] as string
                    }
                    mode="multiple"
                    optionRender={(option) => (
                      <OptionRender option={option} avatar={true} />
                    )}
                    // hasOtherOptions={true}
                    onChange={(e, option) => {
                      handleChangeSelect(e, option, 'customers');
                    }}
                    defaultValue={
                      defaultValues?.customers == -1
                        ? []
                        : defaultValues?.customers
                    }
                  />
                </AppFormItem>
              </Col>
              <Col xs={24} md={12}>
                <AppFormItem
                  name="stickies"
                  label={messages['common.stickiesStatus'] as string}
                >
                  <AppSelectAll
                    form={form}
                    mode="multiple"
                    fieldName="stickies"
                    options={stickyOptions}
                    placeholder={
                      messages['common.stickiesStatusHint'] as string
                    }
                    initialValues={defaultValues?.stickies}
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
      buttonProps={FilterButtonProps}
    />
  );
};
export default TaskFilter;

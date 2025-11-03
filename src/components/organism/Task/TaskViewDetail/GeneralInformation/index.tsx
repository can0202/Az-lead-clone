'use client';
import React, { memo } from 'react';
import { useIntl } from 'react-intl';
import { Col, Row } from 'antd';
import { useDispatch, useSelector } from 'react-redux';
import { AppState } from '@auth0/auth0-react';

import IntlMessages from '@crema/utility/IntlMessages';
import AppProgressBar from 'components/atoms/AppProgressBar';
import { UpdateFieldTaskAction } from 'shared/constants/AppVariables';
import AppInlineSelect from 'components/atoms/AppInlineSelect';
import AppInlineDate from 'components/atoms/AppInlineDate';
import AppInlineSelectMore from 'components/atoms/AppInlineSelectMore';
import { onGetParentTask, onGetTaskBreadcrumb } from 'redux/actions/Task';
import { onGetInventories } from 'redux/actions/Inventory';
import { onGetRelatedCustomers } from 'redux/actions/Customer';
import AppText from 'components/atoms/AppText';
import AppInlineText from 'components/atoms/AppInlineText';
import AppCustomizeEditor from 'components/atoms/AppCustomizeEditor';
import OptionRender from 'components/molecules/OptionRender';
import UploadNote from 'components/molecules/UploadNote';
import { TaskPermission } from 'shared/constants/AppPermission';
import AppTypo from 'components/atoms/AppTypo';
import { getDateTimeString } from 'utils/DateHelper';
import { onSearchWorkflowDetail } from 'redux/actions/Workflow';
import { onGetJobTypes } from 'redux/actions/JobType';
import AppParagraph from 'components/atoms/AppPharagraph';
import AppInlineInventoriesSelectMore from 'components/atoms/AppInlineInventoriesSelectMore';
import OptionInventoriesRender from 'components/molecules/OptionInventoriesRender';
import { replaceInvalidImage } from 'shared/constants/AppConst';
import FileUploadInline from 'components/molecules/FileUploadInline';

import useGeneralInformation from './useFunc';
import styles from '../style.module.scss';

type PropsTypes = {
  detailInfo: any;
  handleUpdateDescription: any;
  setHasAction?: (data: boolean) => void;
  handleSetBreadcrumb: (taskReferences: Array<any>) => void;
};

const GeneralInformation = (props: PropsTypes) => {
  const dispatch = useDispatch();
  const {
    detailInfo,
    handleUpdateDescription,
    setHasAction,
    handleSetBreadcrumb,
  } = props;

  const {
    taskName,
    setTaskName,
    workflowValue,
    setWorkflowValue,

    progress,
    setProgress,
    handleCompleteChangeProgress,
    handleUpdateTaskField,

    // job type
    jobTypeValue,
    setJobTypeValue,

    // priority
    priorityValue,
    setPriorityValue,
    priorityOptions,

    parentTaskValue,
    setParentTaskValue,

    // related customers
    relatedCustomersValues,
    setRelatedCustomersValues,

    // related inventories
    relatedInventoriesValues,
    setRelatedInventoriesValues,

    startDateValue,
    setStartDateValue,
    endDateValue,
    setEndDateValue,

    parentTaskSearchParams,
    setParentTaskSearchParams,

    inventoriesSearchParams,
    setInventoriesSearchParams,

    customersSearchParams,
    setCustomersSearchParams,

    workflowSearchParams,
    setWorkflowSearchParams,

    jobTypeSearchParams,
    setJobTypeSearchParams,

    handleSaveInlineSelect,

    fileAttachments,
    setFileAttachments,
  } = useGeneralInformation(detailInfo, setHasAction);

  const updatedDescription = replaceInvalidImage(
    detailInfo?.description || '',
    fileAttachments,
  );

  const { menuPermissions } = useSelector<AppState, AppState['auth']>(
    ({ auth }) => auth,
  );
  const permission: Array<string> = menuPermissions
    ? menuPermissions['tasks']
    : [];
  const editable = permission?.includes(TaskPermission.EDIT);
  const { messages } = useIntl();

  return (
    <Row
      gutter={[0, 12]}
      style={{ marginBottom: 24 }}
      className={styles.collapse_customer}
    >
      <Col xs={24}>
        <Row gutter={[12, 12]}>
          <Col xs={24} md={12}>
            <Row className="col_item" align={'middle'}>
              <Col xs={10}>
                <AppText type="secondary" ellipsis>
                  <IntlMessages id="common.taskName" />
                </AppText>
              </Col>
              <Col xs={14}>
                {editable ? (
                  <AppInlineText
                    values={taskName}
                    setValues={setTaskName}
                    handleSave={async (value: any) => {
                      if (value == taskName) return;
                      const res: any = await handleUpdateTaskField(
                        value,
                        UpdateFieldTaskAction.NAME,
                        detailInfo?.code,
                      );
                      if (res) {
                        const taskCode = res?.code;
                        const breadcrumb: any = await dispatch(
                          onGetTaskBreadcrumb(taskCode),
                        );
                        const taskReferences: Array<any> = breadcrumb || [];
                        handleSetBreadcrumb(taskReferences);
                      }
                      return res;
                    }}
                    placeholder="Nhập tên công việc"
                  />
                ) : (
                  <AppParagraph ellipsis>
                    {taskName ? taskName : '-'}
                  </AppParagraph>
                )}
              </Col>
            </Row>
          </Col>
          <Col xs={24} md={12}>
            <Row className="col_item">
              <Col xs={10}>
                <AppText type="secondary" ellipsis>
                  <IntlMessages id="common.project" />
                </AppText>
              </Col>
              <Col xs={14} style={{ padding: '3px 6px' }}>
                <AppParagraph ellipsis>
                  {detailInfo?.project?.name ? detailInfo?.project?.name : '-'}
                </AppParagraph>
              </Col>
            </Row>
          </Col>
          <Col xs={24} md={12}>
            <Row className="col_item">
              <Col xs={10}>
                <AppText type="secondary" ellipsis>
                  <IntlMessages id="common.status" />
                </AppText>
              </Col>
              <Col xs={14}>
                {editable &&
                permission?.includes(TaskPermission.UPDATE_STATUS) ? (
                  <AppInlineSelectMore
                    allowClear={false}
                    onGetOptions={onSearchWorkflowDetail}
                    searchParams={{
                      ...workflowSearchParams,
                      projectCode: detailInfo?.project?.code,
                    }}
                    setSearchParams={setWorkflowSearchParams}
                    values={workflowValue}
                    setValues={setWorkflowValue}
                    handleSave={async (value: Array<any>) => {
                      return handleSaveInlineSelect(
                        value,
                        workflowValue,
                        UpdateFieldTaskAction.WORK_FLOW_STATUS,
                      );
                    }}
                    placeholder={<IntlMessages id="common.workflowHint" />}
                  />
                ) : (
                  <AppParagraph ellipsis>
                    {workflowValue
                      ? workflowValue?.map((item) => item?.label || item?.value)
                      : '-'}
                  </AppParagraph>
                )}
              </Col>
            </Row>
          </Col>
          <Col xs={24} md={12}>
            <Row className="col_item">
              <Col xs={10}>
                <AppText type="secondary" ellipsis>
                  <IntlMessages id="common.parentTask" />
                </AppText>
              </Col>
              <Col xs={14}>
                {editable ? (
                  <AppInlineSelectMore
                    isMulti={false}
                    allowClear={true}
                    isParentTask={true}
                    onGetOptions={onGetParentTask}
                    values={parentTaskValue}
                    setValues={setParentTaskValue}
                    searchParams={{
                      ...parentTaskSearchParams,
                      projectCode: detailInfo?.project?.code,
                      taskCode: detailInfo?.code,
                    }}
                    setSearchParams={setParentTaskSearchParams}
                    handleSave={async (value: Array<any>) => {
                      const res: any = await handleSaveInlineSelect(
                        value,
                        parentTaskValue,
                        UpdateFieldTaskAction.PARENT_TASK,
                      );
                      if (res) {
                        const taskCode = res?.code;
                        const breadcrumb: any = await dispatch(
                          onGetTaskBreadcrumb(taskCode),
                        );
                        const taskReferences: Array<any> = breadcrumb || [];
                        handleSetBreadcrumb(taskReferences);
                      }
                      return res;
                    }}
                    placeholder={<IntlMessages id="common.parentTaskHint" />}
                    optionRender={(option) => (
                      <OptionRender option={option} avatar={false} />
                    )}
                  />
                ) : (
                  <AppParagraph ellipsis>
                    {parentTaskValue?.length > 0
                      ? parentTaskValue?.map(
                          (item) => item?.label || item?.value,
                        )
                      : '-'}
                  </AppParagraph>
                )}
              </Col>
            </Row>
          </Col>
          <Col xs={24} md={12}>
            <Row className="col_item">
              <Col xs={10}>
                <AppText type="secondary" ellipsis>
                  <IntlMessages id="common.startDate" />
                </AppText>
              </Col>
              <Col xs={14}>
                {editable ? (
                  <AppInlineDate
                    value={startDateValue}
                    setValue={setStartDateValue}
                    handleSave={async (value: string) => {
                      const fieldValue = value;
                      const fieldKey = UpdateFieldTaskAction.START_DATE;
                      const taskCode = detailInfo?.code;
                      const res: any = await handleUpdateTaskField(
                        fieldValue,
                        fieldKey,
                        taskCode,
                      );
                      return res;
                    }}
                  />
                ) : (
                  <AppParagraph ellipsis>
                    {startDateValue ? getDateTimeString(startDateValue) : '-'}
                  </AppParagraph>
                )}
              </Col>
            </Row>
          </Col>
          <Col xs={24} md={12}>
            <Row className="col_item">
              <Col xs={10}>
                <AppText type="secondary" ellipsis>
                  <IntlMessages id="common.endDate" />
                </AppText>
              </Col>
              <Col xs={14}>
                {editable ? (
                  <AppInlineDate
                    value={endDateValue}
                    setValue={setEndDateValue}
                    handleSave={async (value: string) => {
                      if (value?.toString() === endDateValue?.toString())
                        return;
                      const fieldValue = value;
                      const fieldKey = UpdateFieldTaskAction.END_DATE;
                      const taskCode = detailInfo?.code;
                      const res: any = await handleUpdateTaskField(
                        fieldValue,
                        fieldKey,
                        taskCode,
                      );
                      return res;
                    }}
                  />
                ) : (
                  <AppParagraph ellipsis>
                    {endDateValue ? getDateTimeString(endDateValue) : '-'}
                  </AppParagraph>
                )}
              </Col>
            </Row>
          </Col>
          <Col xs={24} md={12}>
            <Row className="col_item">
              <Col xs={10}>
                <AppText type="secondary" ellipsis>
                  <IntlMessages id="common.progress" />
                </AppText>
              </Col>
              <Col xs={14} style={{ marginTop: -6, paddingLeft: 6 }}>
                {editable ? (
                  <AppProgressBar
                    percent={progress}
                    setPercent={setProgress}
                    onChangeComplete={handleCompleteChangeProgress}
                  />
                ) : (
                  <AppText>{progress}%</AppText>
                )}
              </Col>
            </Row>
          </Col>
          <Col xs={24} md={12}>
            <Row className="col_item">
              <Col xs={10}>
                <AppText type="secondary" ellipsis>
                  <IntlMessages id="common.priority" />
                </AppText>
              </Col>
              <Col xs={14}>
                {editable ? (
                  <AppInlineSelect
                    allowClear={false}
                    values={priorityValue}
                    setValues={setPriorityValue}
                    options={priorityOptions}
                    handleSave={async (value: Array<any>) => {
                      return handleSaveInlineSelect(
                        value,
                        priorityValue,
                        UpdateFieldTaskAction.PRIORITY,
                      );
                    }}
                    placeholder={<IntlMessages id="common.priorityHint" />}
                  />
                ) : (
                  <AppParagraph ellipsis>
                    {priorityValue?.length
                      ? priorityValue?.map((item) => item?.label || item?.value)
                      : '-'}
                  </AppParagraph>
                )}
              </Col>
            </Row>
          </Col>
          <Col xs={24} md={12}>
            <Row className="col_item">
              <Col xs={10}>
                <AppText type="secondary" ellipsis>
                  <IntlMessages id="common.jobType" />
                </AppText>
              </Col>
              <Col xs={14}>
                {editable ? (
                  <AppInlineSelectMore
                    onGetOptions={onGetJobTypes}
                    searchParams={jobTypeSearchParams}
                    setSearchParams={setJobTypeSearchParams}
                    allowClear={false}
                    values={jobTypeValue}
                    setValues={setJobTypeValue}
                    handleSave={async (value: Array<any>) => {
                      return handleSaveInlineSelect(
                        value,
                        jobTypeValue,
                        UpdateFieldTaskAction.JOB_TYPE,
                      );
                    }}
                    placeholder={<IntlMessages id="common.jobTypeHint" />}
                  />
                ) : (
                  <AppParagraph ellipsis>
                    {jobTypeValue?.length
                      ? jobTypeValue
                          ?.map((item) => item?.label || item?.value)
                          .join(', ')
                      : '-'}
                  </AppParagraph>
                )}
              </Col>
            </Row>
          </Col>
          <Col xs={24} md={12}>
            <Row className="col_item">
              <Col xs={10}>
                <AppText type="secondary" ellipsis>
                  <IntlMessages id="common.relatedInventories" />
                </AppText>
              </Col>
              <Col xs={14}>
                {editable ? (
                  <AppInlineInventoriesSelectMore
                    isParentTask={true}
                    isMulti={true}
                    allowClear={false}
                    onGetOptions={onGetInventories}
                    values={relatedInventoriesValues}
                    setValues={setRelatedInventoriesValues}
                    searchParams={inventoriesSearchParams}
                    setSearchParams={setInventoriesSearchParams}
                    handleSave={async (values: Array<any>) => {
                      return handleSaveInlineSelect(
                        values,
                        relatedInventoriesValues,
                        UpdateFieldTaskAction.INVENTORIES,
                        true,
                      );
                    }}
                    placeholder={
                      <IntlMessages id="common.relatedInventoriesHint" />
                    }
                    optionRender={(option) => (
                      <OptionInventoriesRender option={option} />
                    )}
                    // tagRender={TagInventoriesRender}
                  />
                ) : (
                  <AppParagraph ellipsis>
                    {relatedInventoriesValues?.length
                      ? relatedInventoriesValues
                          ?.map((item) => item?.label || item.productCode)
                          .join(', ')
                      : '-'}
                  </AppParagraph>
                )}
              </Col>
            </Row>
          </Col>
          <Col xs={24} md={12}>
            <Row className="col_item">
              <Col xs={10}>
                <AppText type="secondary" ellipsis>
                  <IntlMessages id="common.relatedCustomers" />
                </AppText>
              </Col>
              <Col xs={14}>
                {editable ? (
                  <AppInlineSelectMore
                    isMulti={true}
                    isParentTask={true}
                    allowClear={false}
                    searchParams={customersSearchParams}
                    setSearchParams={setCustomersSearchParams}
                    onGetOptions={onGetRelatedCustomers}
                    values={relatedCustomersValues}
                    setValues={setRelatedCustomersValues}
                    handleSave={async (values: Array<any>) => {
                      return handleSaveInlineSelect(
                        values,
                        relatedCustomersValues,
                        UpdateFieldTaskAction.CUSTOMERS,
                        true,
                      );
                    }}
                    placeholder={
                      <IntlMessages id="common.relatedCustomersHint" />
                    }
                    mode="multiple"
                    optionRender={(option) => <OptionRender option={option} />}
                  />
                ) : (
                  <AppParagraph ellipsis>
                    {relatedCustomersValues?.length
                      ? relatedCustomersValues
                          ?.map((item) => item?.label || item?.value)
                          .join(', ')
                      : '-'}
                  </AppParagraph>
                )}
              </Col>
            </Row>
          </Col>
          <Col xs={24} md={12}>
            <Row className="col_item">
              <Col xs={10}>
                <AppText type="secondary" ellipsis>
                  <IntlMessages id="common.deliveryDate" />
                </AppText>
              </Col>
              <Col xs={14} style={{ padding: '3px 6px' }}>
                <AppTypo variant="p-md-reg">
                  <span style={{ color: '#121111' }}>
                    {detailInfo?.createdDate
                      ? getDateTimeString(detailInfo?.createdDate)
                      : '-'}
                  </span>
                </AppTypo>
              </Col>
            </Row>
          </Col>
        </Row>
      </Col>

      {/* Mô tả */}
      <Col xs={24} className={styles.description}>
        <Row gutter={[0, 6]}>
          <Col xs={24}>
            <AppText className="sm_title" style={{ color: '#9FA6AD' }}>
              {messages['common.description'] as string}
            </AppText>
          </Col>
          <Col xs={24}>
            <AppCustomizeEditor
              editable={editable}
              description={updatedDescription || ''}
              handleSave={handleUpdateDescription}
            />
          </Col>
        </Row>
      </Col>
      <Col xs={24}>
        <Row gutter={[0, 6]}>
          <Col xs={24}>
            <UploadNote />
            <FileUploadInline
              taskCode={detailInfo?.code}
              fileList={fileAttachments}
              setFileList={setFileAttachments}
            />
          </Col>
        </Row>
      </Col>
    </Row>
  );
};

export default memo(GeneralInformation);

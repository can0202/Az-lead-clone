import { Col, FormInstance, Row } from 'antd';
import { useIntl } from 'react-intl';
import { memo } from 'react';

import { ActionType, AttachmentType } from 'shared/constants/AppVariables';
import AppFormItem from 'components/atoms/AppFormItem';
import AppSelect from 'components/atoms/AppSelect';
import AppTypo from 'components/atoms/AppTypo';
import AppInput from 'components/atoms/AppInput';
import { onGetInventories } from 'redux/actions/Inventory';
import { onGetParentTask } from 'redux/actions/Task';
import { onGetProjects } from 'redux/actions/Project';
import CalendarImg from 'assets/icon/Calendar.png';
import useFormMessage from '@crema/utility/hooks/useFormMessage';
import { dateTimeFormat, replaceInvalidImage } from 'shared/constants/AppConst';
import OptionRender from 'components/molecules/OptionRender';
import { onGetCustomerList } from 'redux/actions/Customer';
import { onGetJobTypes } from 'redux/actions/JobType';
import { ConvertToNumber } from 'utils/NumberHelper';
import UploadNote from 'components/molecules/UploadNote';
import AppInputNumber, { NumberType } from 'components/atoms/AppInputNumber';
import AppSelectLoadMore from 'components/atoms/AppSelectLoadMore';
import { TaskPermission } from 'shared/constants/AppPermission';
import AppDatePicker from 'components/atoms/AppDatePicker';
import Validators from 'shared/validators';
import AppLoader from '@crema/components/AppLoader';
import FileUpload from 'components/molecules/FileUpload';
import EditorV2 from 'components/atoms/EditorV2';

import useTaskDetail from './useTaskDetail';

type PropsTypes = {
  permission: Array<string>;
  form: FormInstance;
  taskDetail: any;
  info: any;
  fileAttachments: any[];
  setFileAttachments: (fileAttachments: any[]) => void;
  projectCode: string;
  setProjectCode: (projectCode: string) => void;
  isChecked: boolean;
  setIsChecked: (isChecked: boolean) => void;
};
const GeneralInfo = (props: PropsTypes) => {
  const {
    permission,
    form,
    taskDetail,
    info,
    fileAttachments,
    setFileAttachments,
    projectCode,
    setProjectCode,
    setIsChecked,
  } = props;
  const { messages } = useIntl();
  const {
    formatRequiredLabelId: frl,
    formatRequiredMessageId: frm,
    formatSelectRequiredMessageId: fsrm,
  } = useFormMessage();

  const {
    isAddSubTask,
    initProject,
    initParentTask,
    initJobType,
    initWorkflow,
    initInventories,
    initCustomersOptions,

    projectSearchParams,
    setProjectSearchParams,
    priorityOptions,

    disabled,
    handleChangeProject,

    parentTaskSearchParams,
    setParentTaskSearchParams,

    relatedCustomersSearchParams,
    setRelatedCustomersSearchParams,

    jobTypeSearchParams,
    setJobTypeSearchParams,

    inventoriesSearchParams,
    setInventoriesSearchParams,

    description,
    setDescription,

    handleChangeEditor,
    handleCustomRequest,
    handleRemoveFile,
    loading,
  } = useTaskDetail(
    form,
    taskDetail,
    info,
    projectCode,
    setProjectCode,
    fileAttachments,
    setFileAttachments,
    setIsChecked,
  );

  const updatedDescription = replaceInvalidImage(description, fileAttachments);

  return (
    <>
      <Row gutter={[16, 16]}>
        <Col xs={24}>
          <AppTypo variant="p-lg-semi">I. Thông tin chung</AppTypo>
        </Col>
        <Col xs={24} md={12}>
          <AppFormItem
            normalize={(value) => value.trimStart()}
            rules={[
              {
                required: true,
                whitespace: true,
                message: frm('common.taskName'),
              },
            ]}
            name="name"
            label={frl('common.taskName')}
          >
            <AppInput
              type="text"
              placeholder={messages['common.taskNameHint'] as string}
              maxLength={255}
            />
          </AppFormItem>
        </Col>
        <Col xs={24} md={12}>
          <AppFormItem
            rules={[{ required: true, message: fsrm('common.project') }]}
            name="project"
            label={frl('common.project')}
          >
            <AppSelectLoadMore
              defaultValue={initProject}
              searchParams={projectSearchParams}
              onGetOptions={onGetProjects}
              placeholder={messages['common.projectHint'] as string}
              onChange={handleChangeProject}
              disabled={info?.type === ActionType.EDIT || isAddSubTask}
              optionRender={(option) => (
                <OptionRender option={option} avatar={false} />
              )}
            />
          </AppFormItem>
        </Col>
        <Col xs={24} md={12}>
          <AppFormItem
            rules={[{ required: true, message: fsrm('common.status') }]}
            name="workflowStatus"
            label={frl('common.status')}
          >
            <AppSelect
              allowClear={false}
              disabled={
                disabled ||
                (!permission?.includes(TaskPermission.UPDATE_STATUS) &&
                  info?.type == ActionType.EDIT)
              }
              placeholder={messages['common.statusHint'] as string}
              options={initWorkflow}
            />
          </AppFormItem>
        </Col>
        <Col xs={24} md={12}>
          <AppFormItem
            name="parentTask"
            label={messages['common.parentTask'] as string}
          >
            <AppSelectLoadMore
              onGetOptions={onGetParentTask}
              searchParams={parentTaskSearchParams}
              disabled={disabled || isAddSubTask}
              placeholder={messages['common.parentTaskHint'] as string}
              defaultValue={initParentTask}
              optionRender={(option) => (
                <OptionRender option={option} avatar={false} />
              )}
            />
          </AppFormItem>
        </Col>
        <Col xs={24} md={12}>
          <AppFormItem
            name="startDate"
            label={messages['common.startDate'] as string}
          >
            <AppDatePicker
              showTime
              format={dateTimeFormat[1]}
              placeholder={dateTimeFormat[1].toLocaleLowerCase()}
              suffixIcon={<img src={CalendarImg.src} alt="" />}
              showNow={false}
            />
          </AppFormItem>
        </Col>
        <Col xs={24} md={12}>
          <AppFormItem
            name="endDate"
            label={messages['common.endDate'] as string}
          >
            <AppDatePicker
              showTime
              format={dateTimeFormat[1]}
              placeholder={dateTimeFormat[1].toLocaleLowerCase()}
              suffixIcon={<img src={CalendarImg.src} alt="" />}
              showNow={false}
            />
          </AppFormItem>
        </Col>
        <Col xs={24} md={12}>
          <AppFormItem
            name="progress"
            label={messages['common.progress'] as string}
            normalize={(value) => {
              return ConvertToNumber(value);
            }}
          >
            <AppInputNumber
              numberType={NumberType.INTEGER}
              placeholder={'0'}
              min={0}
              max={100}
              maxLength={3}
              suffix={'%'}
            />
          </AppFormItem>
        </Col>
        <Col xs={24} md={12}>
          <AppFormItem
            name="priority"
            label={messages['common.priority'] as string}
          >
            <AppSelect
              options={priorityOptions}
              placeholder={messages['common.priorityHint'] as string}
            />
          </AppFormItem>
        </Col>
        <Col xs={24} md={12}>
          <AppFormItem
            name="jobType"
            label={messages['common.jobType'] as string}
          >
            <AppSelectLoadMore
              onGetOptions={onGetJobTypes}
              searchParams={jobTypeSearchParams}
              placeholder={messages['common.jobTypeHint'] as string}
              defaultValue={initJobType}
            />
          </AppFormItem>
        </Col>
        <Col xs={24} md={12}>
          <AppFormItem
            name="inventories"
            label={messages['common.relatedInventories'] as string}
          >
            <AppSelectLoadMore
              mode="multiple"
              defaultValue={initInventories}
              onGetOptions={onGetInventories}
              searchParams={inventoriesSearchParams}
              placeholder={messages['common.relatedInventoriesHint'] as string}
              optionRender={(option) => <OptionRender option={option} />}
              useForInventories={true}
            />
          </AppFormItem>
        </Col>
        <Col xs={24} md={12}>
          <AppFormItem
            name="customers"
            label={messages['common.relatedCustomers'] as string}
          >
            <AppSelectLoadMore
              mode="multiple"
              defaultValue={initCustomersOptions}
              onGetOptions={onGetCustomerList}
              searchParams={relatedCustomersSearchParams}
              placeholder={messages['common.relatedCustomersHint'] as string}
              optionRender={(option) => <OptionRender option={option} />}
            />
          </AppFormItem>
        </Col>
        <Col xs={24}>
          <AppFormItem
            name="description"
            label="Mô tả"
            rules={[
              {
                validator: (_, value) => {
                  if (value) {
                    return Validators.MaxValueHTML(value, 1500);
                  }
                },
                message: messages[
                  'validator.descriptionMaxLength1500'
                ] as string,
              },
            ]}
          >
            <EditorV2
              data={
                info.type === ActionType.EDIT ? updatedDescription : description
              }
              setData={setDescription}
              uploadType={AttachmentType.FILE_TASK_EDITOR}
              handleChangeEditor={handleChangeEditor}
              placeholder={messages['common.taskDescriptionHint'] as string}
            />
          </AppFormItem>
        </Col>
        <Col xs={24}>
          {loading && <AppLoader />}
          <AppFormItem name="fileAttachments">
            <UploadNote />
            <FileUpload
              attachmentType={AttachmentType.FILE_TASK}
              fileList={fileAttachments}
              setFileList={setFileAttachments}
              acceptDelete={false}
            />
          </AppFormItem>
        </Col>
      </Row>
    </>
  );
};
export default memo(GeneralInfo);

import { Col, Row } from 'antd';
import React, { memo } from 'react';
import { useIntl } from 'react-intl';
import { FormInstance } from 'antd/lib';

import AppCheckbox from 'components/atoms/AppCheckbox';
import AppTypo from 'components/atoms/AppTypo';
import AppFormItem from 'components/atoms/AppFormItem';
import { onSearchEmployeesDetail } from 'redux/actions/Employees';
import AppSelectLoadMore from 'components/atoms/AppSelectLoadMore';
import { TaskPermission } from 'shared/constants/AppPermission';
import { ActionType } from 'shared/constants/AppVariables';
import IntlMessages from '@crema/utility/IntlMessages';
import OptionEmployeeRender from 'components/molecules/OptionEmployeeRender';
import AvatarGroupDisplay from 'components/molecules/AvatarGroupDisplay';

import useTaskWork from './useTaskWork';

type PropsTypes = {
  permission: Array<string>;
  form: FormInstance;
  info: any;
  projectCode: string;
  taskDetail: any;
  isChecked: boolean;
  setIsChecked: (isChecked: boolean) => void;
};
const TaskWork = (props: PropsTypes) => {
  const {
    permission,
    form,
    info,
    projectCode,
    taskDetail,
    isChecked,
    setIsChecked,
  } = props;
  const { type } = info;
  const { messages } = useIntl();
  const editable = permission?.includes(TaskPermission.UPDATE_SPECIAL_EMPLOYEE);
  const {
    reporterSearchParams,
    assigneesSearchParams,
    disabled,
    handleChangeAssignees,
    handleChangeReporters,
    handleChangeCheckbox,

    specialStaffInChargesExtraSearchParams,

    initReporters,
    initAssignees,
    initSpecialStaffs,
    initSpecialStaffsExtra,
    specialStaffInChargesOptions,
  } = useTaskWork(editable, form, info, projectCode, taskDetail, setIsChecked);

  let editTask = true;
  if (taskDetail?.specialStaffInCharges?.length > 0) {
    if (
      !permission.includes(TaskPermission.UPDATE_SPECIAL_EMPLOYEE) &&
      info?.type == ActionType.EDIT
    ) {
      editTask = false;
    }
  }

  return (
    <Row gutter={[16, 16]}>
      <Col xs={24}>
        <AppTypo variant="p-lg-semi">II. Thực hiện công việc</AppTypo>
      </Col>
      <Col xs={24}>
        <AppFormItem
          name="assignees"
          label={messages['common.assignees'] as string}
        >
          <AppSelectLoadMore
            mode="multiple"
            disabled={
              disabled ||
              (info?.type == ActionType.EDIT &&
                !permission?.includes(TaskPermission.ATTACH_ASSIGNEES)) ||
              !editTask
            }
            defaultValue={initAssignees}
            searchParams={assigneesSearchParams}
            onGetOptions={onSearchEmployeesDetail}
            placeholder={messages['common.assigneesHint'] as string}
            onChange={handleChangeAssignees}
            optionRender={(option) => <OptionEmployeeRender option={option} />}
          />
        </AppFormItem>
      </Col>
      <Col xs={24}>
        <AppFormItem
          name="reporters"
          label={messages['common.reporters'] as string}
        >
          {/* Disable trong trường hợp nếu người đo có quyền phân công người phụ trách/ thực hiện 
          nhưng không có quyền phân công người truy cập đặc biệt và chưa có giá trị người truy cập đặc biêt (chưa tích chọn) */}
          <AppSelectLoadMore
            mode="multiple"
            disabled={disabled || !editTask}
            defaultValue={initReporters}
            searchParams={reporterSearchParams}
            onGetOptions={onSearchEmployeesDetail}
            onChange={handleChangeReporters}
            placeholder={messages['common.reportersHint'] as string}
            optionRender={(option) => <OptionEmployeeRender option={option} />}
          />
        </AppFormItem>
      </Col>
      <Col xs={24}>
        <AppFormItem name="checkbox" valuePropName="checked">
          <AppCheckbox
            disabled={disabled || !editable}
            onChange={handleChangeCheckbox}
          >
            <IntlMessages id="common.limitAccessWorkInformation" />
          </AppCheckbox>
        </AppFormItem>
      </Col>
      <Col xs={24} style={{ display: isChecked ? 'block' : 'none' }}>
        <div
          style={{
            border: '.5px dashed #BDBDBD',
            padding: '16px',
            borderRadius: '12px',
          }}
        >
          <Row gutter={[0, 16]}>
            <Col
              xs={24}
              hidden={
                specialStaffInChargesOptions.length == 0 &&
                type === ActionType.EDIT
              }
            >
              <AppFormItem
                name="specialStaffInCharges"
                label={
                  messages['common.limitWhoCanAccessWorkInformation'] as string
                }
              >
                <AvatarGroupDisplay
                  items={specialStaffInChargesOptions}
                  maxCount={10}
                  justify="start"
                />
              </AppFormItem>
            </Col>

            <Col xs={24}>
              <AppFormItem
                name="specialStaffInChargesExtra"
                label={messages['common.specialStaffInChargesExtra'] as string}
              >
                <AppSelectLoadMore
                  mode="multiple"
                  disabled={disabled || !editable}
                  searchParams={specialStaffInChargesExtraSearchParams}
                  onGetOptions={onSearchEmployeesDetail}
                  placeholder={
                    messages['common.specialStaffInChargesExtra'] as string
                  }
                  defaultValue={initSpecialStaffsExtra}
                  optionRender={(option) => (
                    <OptionEmployeeRender option={option} />
                  )}
                />
              </AppFormItem>
            </Col>
          </Row>
        </div>
      </Col>
    </Row>
  );
};

export default memo(TaskWork);

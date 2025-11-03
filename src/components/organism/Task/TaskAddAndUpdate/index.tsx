import { Col, Row } from 'antd';
import React, { memo } from 'react';
import { FormInstance } from 'antd/lib';
import { useSelector } from 'react-redux';
import { AppState } from '@auth0/auth0-react';

import AppLoader from '@crema/components/AppLoader';
import AppForm from 'components/atoms/AppForm';
import { ActionType, API_RESPONSE_CODE } from 'shared/constants/AppVariables';
import ErrorResponse from 'components/molecules/ErrorResponse';
import { AppModalProps } from 'components/molecules/AppModalV3';

import styles from './style.module.scss';
import TaskWork from './TaskWork';
import useTaskAddAndUpdate from './useTaskAddAndUpdate';
import GeneralInfo from './GeneralInfo';

type PropsTypes = {
  form: FormInstance;
  setIsError?: (isError: boolean) => void;
  fileAttachments: any[];
  setFileAttachments: (fileAttachments: any[]) => void;
  info: any;
  handleChangeModalProps: (values: AppModalProps) => void;
};

const TaskAddAndUpdate = (props: PropsTypes) => {
  const { menuPermissions } = useSelector<AppState, AppState['auth']>(
    ({ auth }) => auth,
  );
  const permission: Array<string> = menuPermissions
    ? menuPermissions['tasks']
    : [];
  const {
    form,
    info,
    fileAttachments,
    setFileAttachments,
    setIsError,
    handleChangeModalProps,
  } = props;
  const {
    res,
    loading,
    projectCode,
    setProjectCode,
    taskDetail,
    handleFieldsChange,
    isChecked,
    setIsChecked,
  } = useTaskAddAndUpdate(
    form,
    info,
    setFileAttachments,
    handleChangeModalProps,
  );

  if (
    (res?.code != API_RESPONSE_CODE.SUCCESS || res?.subCode) &&
    !loading &&
    info?.type == ActionType.EDIT
  ) {
    setIsError?.(true);
    return <ErrorResponse data={res} />;
  }
  return (
    <div>
      {loading ? (
        <AppLoader />
      ) : (
        <AppForm
          form={form}
          onFieldsChange={handleFieldsChange}
          preserve={false}
          hidden={loading}
        >
          <Row gutter={[16, 16]} className={styles.collapse_customer}>
            <Col
              xs={24}
              md={24}
              lg={24}
              xl={16}
              className={styles.left_content}
            >
              <GeneralInfo
                permission={permission}
                form={form}
                taskDetail={taskDetail}
                info={info}
                fileAttachments={fileAttachments}
                setFileAttachments={setFileAttachments}
                projectCode={projectCode}
                setProjectCode={setProjectCode}
                isChecked={isChecked}
                setIsChecked={setIsChecked}
              />
            </Col>
            <Col
              xs={24}
              md={24}
              lg={24}
              xl={8}
              className={styles.right_content}
            >
              <TaskWork
                permission={permission}
                form={form}
                info={info}
                projectCode={projectCode}
                taskDetail={taskDetail}
                isChecked={isChecked}
                setIsChecked={setIsChecked}
              />
            </Col>
          </Row>
        </AppForm>
      )}
    </div>
  );
};

export default memo(TaskAddAndUpdate); // TaskAddAndUpdate;

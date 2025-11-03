import { Col, Row } from 'antd';
import React from 'react';
import { FormInstance } from 'antd/lib';

import AppForm from 'components/atoms/AppForm';
import AppLoader from '@crema/components/AppLoader';
import useViewportHeight from 'hook/useViewportHeight';

import StaffInvolvedTable from '../StaffInvolvedTable';
import useProjectAndUpdate from './useProjectAndUpdate';
import GeneralInfo from './GeneralInfo';
import styles from './style.module.scss';

type PropsTypes = {
  projectCode: string;
  info: any;
  form: FormInstance;
  dataSource: any;
  setDataSource: (dataSource: any) => void;
  setIsOpen: (isOpen: boolean) => void;
  handleFieldsChange: (e: any) => void;
  setFileList: any;
  fileList: any;
};

const ProjectAddAndUpdate = (props: PropsTypes) => {
  const {
    projectCode,
    info,
    form,
    handleFieldsChange,
    fileList,
    setFileList,
    dataSource,
    setDataSource,
  } = props;
  const viewPort = useViewportHeight();
  const { projectDetail, loading, searchParams } = useProjectAndUpdate(
    projectCode,
    form,
    info,
    setFileList,
    setDataSource,
  );

  if (loading) return <AppLoader />;
  return (
    <AppForm form={form} onFieldsChange={handleFieldsChange} preserve={false}>
      <Row className={styles.project_update} gutter={[16, 16]}>
        <Col
          xs={24}
          md={24}
          lg={24}
          xl={12}
          className={styles.left_content}
          style={{
            height: `${viewPort - 380}px`,
          }}
        >
          <GeneralInfo
            info={info}
            projectDetail={projectDetail}
            searchParams={searchParams}
            loading={loading}
            fileList={fileList}
            setFileList={setFileList}
          />
        </Col>
        <Col
          xs={24}
          md={24}
          lg={24}
          xl={12}
          className={styles.right_content}
          style={{
            height: `${viewPort - 380}px`,
          }}
        >
          <StaffInvolvedTable
            dataSource={dataSource}
            setDataSource={setDataSource}
          />
        </Col>
      </Row>
    </AppForm>
  );
};

export default ProjectAddAndUpdate;

import { Col, Row } from 'antd';
import { useState } from 'react';

import AppLoader from '@crema/components/AppLoader';
import useResize from 'hook/useResize';

import FuncPermission from './FuncPermission';
import DataPermission from './DataPermission';
import AccessPermission from './AccessPermission';
import styles from '../style.module.scss';

export enum PermissionType {
  ACCESS = 'HD1-HT',
  areaLevel = 'areaLevel',
}

type PropsTypes = {
  isSystem: boolean;
  loading: boolean;
  submitData: any;
  setSubmitData: (data: any) => void;
};

const PermissionContent = (props: PropsTypes) => {
  const { isSystem, loading, submitData, setSubmitData } = props;
  const [disabled, setDisabled] = useState(false);
  const isMobile = useResize(767);

  const handleChange = (
    value: boolean | number,
    permissionType: PermissionType,
  ) => {
    const newSubmitData = submitData.map((item: any) => {
      if (item.metadata === permissionType) {
        return {
          ...item,
          value: value,
        };
      }
      return item;
    });
    setSubmitData(newSubmitData);
    switch (permissionType) {
      case PermissionType.ACCESS:
        setDisabled(!value);
        break;
      default:
        break;
    }
  };

  if (loading && !isMobile) return <AppLoader />;
  return (
    <Row gutter={[0, 16]} className={styles.permission_content}>
      <Col xs={24}>
        <AccessPermission
          isSystem={isSystem}
          submitData={submitData}
          handleChange={handleChange}
          setDisabled={setDisabled}
        />
      </Col>
      <Col xs={24}>
        <FuncPermission
          isSystem={isSystem}
          disabled={disabled}
          submitData={submitData}
          setSubmitData={setSubmitData}
        />
      </Col>
      <Col xs={24}>
        <DataPermission
          isSystem={isSystem}
          disabled={disabled}
          submitData={submitData}
          handleChange={handleChange}
        />
      </Col>
    </Row>
  );
};

export default PermissionContent;

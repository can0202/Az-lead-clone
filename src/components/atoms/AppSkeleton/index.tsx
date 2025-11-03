import { Col, Row, Skeleton } from 'antd';
import { SkeletonProps } from 'antd/lib';
import React from 'react';

import styles from './style.module.scss';

type AppSkeletonProps = {
  numRow?: number;
};

const AppSkeleton = (props: SkeletonProps & AppSkeletonProps) => {
  const { numRow } = props;
  return (
    <Row gutter={[12, 12]} style={{ width: '100%' }}>
      {[...Array(numRow)].map((x, i) => (
        <Col xs={24} md={8} lg={6} key={i}>
          <Skeleton {...props} className={styles.app_skeleton} />
        </Col>
      ))}
    </Row>
  );
};

export default AppSkeleton;

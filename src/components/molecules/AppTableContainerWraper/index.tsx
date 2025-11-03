import { Col, Row } from 'antd';
import React from 'react';

import styles from './style.module.scss';
type PropTypes = {
  children: any;
};
const AppTableContainerWraper = (props: PropTypes) => {
  const { children } = props;
  return (
    <Row className={styles.app_table_wraper}>
      <Col xs={24}>{children}</Col>
    </Row>
  );
};

export default AppTableContainerWraper;

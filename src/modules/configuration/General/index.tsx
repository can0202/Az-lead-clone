import { Col, Row } from 'antd';
import { memo } from 'react';

import GeneralInfo from 'components/organism/General';

const General = () => {
  return (
    <Row justify={'space-between'} align={'middle'} gutter={[16, 16]}>
      <Col xs={24}>
        <GeneralInfo />
      </Col>
    </Row>
  );
};
export default memo(General);

import { Col, Row } from 'antd';
import React from 'react';

import DescriptionDisplay from 'components/molecules/DescriptionDisplay';
import RowDisplayV2 from 'components/molecules/RowDisplayV2';

type PropsTypes = {
  record: any;
};
const ContentTab1 = (props: PropsTypes) => {
  const { record } = props;
  return (
    <Row gutter={[16, 16]}>
      <Col xs={24}>
        <Row gutter={[0, 16]}>
          <Col xs={24}>
            <RowDisplayV2
              responsiveType="basic"
              labelId="common.propertyName"
              valueId={record?.name}
              ellipsis={false}
              divider={true}
            />
          </Col>
          <Col xs={24}>
            <DescriptionDisplay description={record?.description} />
          </Col>
        </Row>
      </Col>
    </Row>
  );
};

export default ContentTab1;

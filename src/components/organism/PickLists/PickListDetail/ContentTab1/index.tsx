import { Col, Row } from 'antd';
import React from 'react';

import DescriptionDisplay from 'components/molecules/DescriptionDisplay';
import RowDisplayV2 from 'components/molecules/RowDisplayV2';

type PropsTypes = {
  pickListDetail: any;
};

const ContentTab1 = (props: PropsTypes) => {
  const { pickListDetail } = props;
  return (
    <Row gutter={[0, 16]}>
      <Col xs={24}>
        <RowDisplayV2
          labelId="common.listName"
          valueId={pickListDetail?.name}
          responsiveType={'basic'}
          divider
          ellipsis={false}
        />
      </Col>
      <Col xs={24}>
        <DescriptionDisplay description={pickListDetail?.description} />
      </Col>
    </Row>
  );
};

export default ContentTab1;

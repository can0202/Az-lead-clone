import { Col, Row } from 'antd';
import React from 'react';
import CardWorkspace from '@crema/components/CardWorkspace';

type PropsType = {
  itemDetail: any;
};

const CardDetail = (props: PropsType) => {
  const { itemDetail } = props;
  return (
    <Row gutter={[0, 16]}>
      <Col xs={24}>
        <h4 className="heading">Chi tiết thành viên</h4>
      </Col>
      <Col xs={24}>
        <CardWorkspace
          avatar={itemDetail?.avatar}
          name={itemDetail?.name}
          date={itemDetail?.employeeInCharge?.registerDate}
          phone={itemDetail?.phone}
          email={itemDetail?.email}
        />
      </Col>
    </Row>
  );
};

export default CardDetail;

import { Col, Row } from 'antd';
import Image from 'next/image';

// import NotFoundImage from 'assets/image/not-found-select.svg';
import NotFoundImage from 'assets/image/Layer_1.png';
import IntlMessages from '@crema/utility/IntlMessages';
const NotFoundSelect = () => {
  return (
    <Row
      gutter={[16, 16]}
      justify="center"
      align="middle"
      style={{ textAlign: 'center' }}
    >
      <Col xs={24} sm={24} md={24}>
        <Image src={NotFoundImage.src} width={152} height={121} alt="" />
      </Col>
      <Col xs={24} sm={24} md={24}>
        <p style={{ fontSize: 14, fontWeight: 400, color: '#121111' }}>
          <IntlMessages id="common.emptyData" />
        </p>
      </Col>
    </Row>
  );
};
export default NotFoundSelect;

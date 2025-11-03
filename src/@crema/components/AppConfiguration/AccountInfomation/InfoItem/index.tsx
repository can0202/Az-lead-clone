import { Col, Image, Row } from 'antd';
import BagIcon from 'assets/configuration/Bag.svg';

const InfoItem = (props: any) => {
  return (
    <Row>
      <Col flex={'44px'}>
        <Image src={BagIcon.src} preview={false} />
      </Col>
      <Col flex={'auto'}></Col>
    </Row>
  );
};

export default InfoItem;

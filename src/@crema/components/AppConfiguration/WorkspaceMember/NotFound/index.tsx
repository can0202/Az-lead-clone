import { Col, Image, Row } from 'antd';
import AppText from 'components/atoms/AppText';
import React from 'react';
import imgEmpty from 'assets/image/Layer_1.png';

type NotFoundProp = {
  title?: string;
  image?: any;
};

const NotFound = (props: NotFoundProp) => {
  const { title, image } = props;
  return (
    <div className="not-found">
      <Row gutter={[0, 16]} justify={'center'} align={'middle'}>
        <Col xs={24}>
          <Image
            width={120}
            height={100}
            preview={false}
            src={image.src || imgEmpty.src}
            alt={''}
          />
        </Col>
        <Col xs={24}>
          <AppText style={{ fontWeight: 500, fontSize: 16, color: '#111418' }}>
            {title}
          </AppText>
        </Col>
      </Row>
    </div>
  );
};

export default NotFound;

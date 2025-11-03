import { Col, Image, Row } from 'antd';
import React from 'react';

import imgNotFound from 'assets/image/NotFoundResult.png';
import AppText from 'components/atoms/AppText';
import notiImage from 'assets/image/notiImage.png';

import styles from './style.module.scss';

const AppNotFoundNotification = () => {
  return (
    <div className={styles.app_not_found}>
      <Row gutter={[16, 8]} justify={'center'} align={'middle'}>
        <Col xs={24}>
          <Image
            width={120}
            height={100}
            preview={false}
            src={notiImage.src ?? imgNotFound.src}
            alt={''}
          />
        </Col>
        <Col xs={24}>
          <AppText style={{ fontWeight: 500, fontSize: 16, color: '#111418' }}>
            Không có thông báo!
          </AppText>
        </Col>
      </Row>
    </div>
  );
};

export default AppNotFoundNotification;

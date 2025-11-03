'use client';
import React from 'react';
import { Col, Row } from 'antd';
import Image from 'next/image';

import IntlMessages from '@crema/utility/IntlMessages';
import AppPageMeta from '@crema/components/AppPageMeta';
import AppErrorPage from 'components/molecules/AppErrorPage';
import image404 from 'assets/image/404.png';
import AppText from 'components/atoms/AppText';
import AppButton from 'components/atoms/AppButton';
import { initialUrl } from 'shared/constants/AppConst';

import styles from './style.module.scss';
const Error404Page = () => {
  return (
    <>
      <AppPageMeta title="Not Found" />
      <div className={styles.error_page}>
        <Row
          gutter={[16, 16]}
          style={{
            textAlign: 'center',
            justifyContent: 'center',
            alignItems: 'center',
          }}
        >
          <Col xs={24}>
            <Image src={image404.src} alt="" width={550} height={550} />
          </Col>
          <Col xs={24}>
            <AppText style={{ fontSize: 24, fontWeight: '600' }}>
              {'Nội dung bạn tìm kiếm không được tìm thấy!'}
            </AppText>
          </Col>
          <Col xs={24}>
            <AppButton
              type="primary"
              href={initialUrl}
              style={{ width: 'auto' }}
            >
              <IntlMessages id="common.back" />
            </AppButton>
          </Col>
        </Row>
      </div>
    </>
  );
};

export default Error404Page;

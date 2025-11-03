import React from 'react';
import { Col, Row } from 'antd';
import Image from 'next/image';

import AppButton from 'components/atoms/AppButton';
import AppTypo from 'components/atoms/AppTypo';
import IntlMessages from '@crema/utility/IntlMessages';
import { initialUrl } from 'shared/constants/AppConst';

import styles from './style.module.scss';

type PropsType = {
  image?: any;
  title?: string | React.ReactNode;
  description?: string | React.ReactNode;
};

const AppErrorPage = (props: PropsType) => {
  const { image, title, description } = props;
  return (
    <div className={styles.error_page}>
      <Row
        gutter={[20, 32]}
        style={{
          textAlign: 'center',
          justifyContent: 'center',
          alignItems: 'center',
        }}
      >
        <Col xs={24}>
          <Image
            src={image}
            alt=""
            width={550}
            height={550}
            style={{ width: '50%', objectFit: 'contain' }}
          />
        </Col>
        <Col xs={24}>
          <div className={styles.error_content}>
            <AppTypo variant="h1">{title}</AppTypo>
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="356"
              height="3"
              viewBox="0 0 356 3"
              fill="none"
            >
              <path
                d="M0.282227 1.28804C113.922 0.0276536 241.412 0.0179583 355.051 1.28804C241.412 2.55812 113.922 2.54843 0.282227 1.28804Z"
                fill="black"
              />
            </svg>
            <AppTypo variant="h2">{description}</AppTypo>
          </div>
          <AppButton type="primary" href={initialUrl}>
            <IntlMessages id="common.back" />
          </AppButton>
        </Col>
      </Row>
    </div>
  );
};

export default AppErrorPage;

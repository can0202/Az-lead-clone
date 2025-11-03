'use client';
import { Col, Row } from 'antd';
import Image from 'next/image';

import logoImg from 'assets/logo/logo.svg';
import bgCover from 'assets/image/cover_bg.png';
import AppParagraph from 'components/atoms/AppPharagraph';
import DotLoading from 'components/molecules/DotLoading';

import styles from './style.module.scss';

const SwitchMode = () => {
  return (
    <div
      className={styles.home_page}
      style={{ backgroundImage: `url(${bgCover.src})` }}
    >
      <Row>
        <Col xs={{ span: 24 }}>
          <a href="/" className={styles.logo}>
            <Image src={logoImg} alt="Logo" />
          </a>
        </Col>
      </Row>
      <div className={styles.box_card}>
        <AppParagraph strong style={{ textAlign: 'center', fontSize: 20 }}>
          Đang chuyển chức danh
        </AppParagraph>
        <div
          style={{ display: 'flex', justifyContent: 'center', marginTop: 20 }}
        >
          <DotLoading />
        </div>
      </div>
    </div>
  );
};

export default SwitchMode;

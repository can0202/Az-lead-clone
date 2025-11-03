import { Col, Row } from 'antd';
import React from 'react';
import Image from 'next/image';

import AppTypo from 'components/atoms/AppTypo';
// import imgEmpty from 'assets/employees/empty.svg';
import imgEmpty from 'assets/employees/Default Search.png';

import styles from './style.module.scss';

type AppNotFoundProp = {
  title?: string;
  description?: string;
  hide?: boolean;
  isDisplayDescription?: boolean;
};

const AppSearchEmployee = (props: AppNotFoundProp) => {
  const {
    title,
    description,
    hide = false,
    isDisplayDescription = true,
  } = props;
  return (
    <div
      className={styles.app_not_found}
      style={{ display: hide ? 'none' : 'block' }}
    >
      <Row gutter={[16, 8]} justify={'center'} align={'middle'}>
        <Col xs={24}>
          <Image
            style={{ width: '148px', height: '106px' }}
            src={imgEmpty.src}
            alt={title}
            width={148}
            height={106}
          />
        </Col>
        <Col xs={24}>
          <AppTypo variant="p-lg-semi">{title || 'Tìm kiếm nhân sự'}</AppTypo>
        </Col>
        {isDisplayDescription && (
          <Col xs={24}>
            <AppTypo variant="p-md-reg">
              {description ||
                'Nhập chính xác tên đăng nhập của nhân sự để thêm vào doanh nghiệp của bạn.'}
            </AppTypo>
          </Col>
        )}
      </Row>
    </div>
  );
};

export default AppSearchEmployee;

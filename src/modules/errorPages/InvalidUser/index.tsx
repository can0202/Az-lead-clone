'use client';
import { Col, Image, Row } from 'antd';
import { AppState } from '@auth0/auth0-react';
import { useSelector, useDispatch } from 'react-redux';
import { useRouter } from 'next/navigation';

import InvalidUserImage from 'assets/image/invalid-user.svg';
import AppParagraph from 'components/atoms/AppPharagraph';
import AppButton from 'components/atoms/AppButton';
import IntlMessages from '@crema/utility/IntlMessages';
import { onLogout } from 'redux/actions/Auth';
import { onDeleteDevice } from 'redux/actions/Notification';
import { loadState } from 'utils/LocalStore';

import styles from './index.module.scss';
const InvalidUser = () => {
  const { refreshToken } = useSelector<AppState, AppState['auth']>(
    ({ auth }) => auth,
  );
  const dispatch = useDispatch();
  const router = useRouter();

  const handleLogout = async () => {
    const fcmToken = loadState('fcmToken');
    const reqParams = {
      deviceToken: fcmToken,
      platform: 'web',
    };
    await onDeleteDevice(reqParams);
    await dispatch(onLogout(refreshToken));
  };

  return (
    <div className={styles.container}>
      <Row gutter={[32, 32]}>
        <Col xs={24}>
          <Image
            src={InvalidUserImage.src}
            alt="Invalid User"
            preview={false}
          />
        </Col>
        <Col xs={24}>
          <AppParagraph strong style={{ textAlign: 'center', fontSize: 16 }}>
            Bạn không có quyền truy cập nội dung này
          </AppParagraph>
        </Col>
        <Col xs={24}>
          <AppButton type="primary" onClick={() => handleLogout()}>
            <IntlMessages id="common.logout" />
          </AppButton>
        </Col>
      </Row>
    </div>
  );
};

export default InvalidUser;

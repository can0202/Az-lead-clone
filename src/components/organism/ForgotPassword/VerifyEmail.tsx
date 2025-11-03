import { Col, Image, Row } from 'antd';
import React, { useEffect, useState } from 'react';
import { useIntl } from 'react-intl';
import { useDispatch } from 'react-redux';
import { useRouter } from 'next/navigation';

import AppButton from 'components/atoms/AppButton';
import forwardImg from 'assets/icon/forward_pro.svg';
import refreshImg from 'assets/icon/refresh_2.svg';
import verifyImg from 'assets/image/vertifyEmail.png';
import { formatTime } from 'shared/constants/AppConst';
import './styles.scss';
import { onRecoveryPassword } from 'redux/actions/Auth';
import { SHOW_MESSAGE } from 'types/actions/Common.action';
import { onCleanSigninState, onSetSigninStep } from 'redux/actions/Singin';
import { SigninSteps } from 'types/models/Signin';

const VERIFY_EMAIL_TIMEOUT = 'VERIFY_EMAIL_TIMEOUT';

const VerifyEmail = ({ email }) => {
  const route = useRouter();
  const { messages } = useIntl();
  const dispatch = useDispatch();
  const [currentCountdown, setCurrentCountdown] = useState<number>(() => {
    const savedTime = localStorage.getItem(VERIFY_EMAIL_TIMEOUT);
    return savedTime ? parseInt(savedTime, 10) : 0;
  });
  const [isResend, setIsResend] = useState<boolean>(false);
  const handleRefresh = async () => {
    await route.push('/');
    dispatch(onCleanSigninState());
  };

  const handleLogin = async () => {
    dispatch(onSetSigninStep(SigninSteps.ENTER_EMAIL));
    await route.push('/');
  };

  const handleResendEmail = async () => {
    if (!isResend) return;
    const res: any = await dispatch(onRecoveryPassword({ email: email }));
    if (!res) return;
    setIsResend(false);
    const toastProps = {
      type: 'success',
      message: 'Thông báo',
      description: `Chúng tôi đã gửi email xác minh đến địa chỉ: ${email}`,
    };
    dispatch({ type: SHOW_MESSAGE, payload: toastProps });
    localStorage.setItem(VERIFY_EMAIL_TIMEOUT, '60');
    setCurrentCountdown(60);
  };

  useEffect(() => {
    // Lưu thời gian còn lại vào localStorage mỗi khi thay đổi
    localStorage.setItem(VERIFY_EMAIL_TIMEOUT, currentCountdown?.toString());
  }, [currentCountdown]);

  useEffect(() => {
    let timer: NodeJS.Timeout | undefined;
    const count = Number(currentCountdown || 0);

    if (count > 0) {
      timer = setInterval(() => {
        setCurrentCountdown((prev) => prev - 1);
      }, 1000);
    } else if (count <= 0) {
      setIsResend(true);
      setCurrentCountdown(null);
    }

    return () => {
      if (timer) clearInterval(timer); // Dọn dẹp interval khi component unmount hoặc dừng
    };
  }, [currentCountdown]);

  return (
    <div className="register login">
      <Row gutter={[0, 24]} className="verification_email">
        <Col xs={24}>
          <Image
            src={verifyImg.src}
            loading="lazy"
            alt="Logo"
            preview={false}
          />
        </Col>
        <Col xs={24}>
          <div className="verification_email__content">
            <h4>{messages['common.passwordResetAuthen'] as string}</h4>
            <p>
              Chúng tôi đã gửi email đến địa chỉ <strong>{email}</strong>. Vui
              lòng kiểm tra hộp thư đến hoặc spam để đặt lại mật khẩu.
            </p>
          </div>
          <Row
            className="verification_email__cta"
            justify={'center'}
            gutter={[16, 0]}
          >
            <Col className="refresh">
              <AppButton type="link" onClick={handleRefresh}>
                <Image
                  src={refreshImg.src}
                  loading="lazy"
                  alt="Refresh"
                  preview={false}
                />
                <span>{messages['common.changeEmail'] as string}</span>
              </AppButton>
            </Col>
            <Col className="forward">
              <AppButton type="link" onClick={handleResendEmail}>
                <Image
                  src={forwardImg.src}
                  loading="lazy"
                  alt="Refresh"
                  preview={false}
                  style={
                    isResend
                      ? { cursor: 'pointer' }
                      : {
                          opacity: 0.4,
                          cursor: 'not-allowed',
                          pointerEvents: 'none',
                        }
                  }
                />
                <span>
                  <label
                    style={
                      isResend
                        ? { cursor: 'pointer', color: '#1D3D50' }
                        : {
                            opacity: 0.4,
                            cursor: 'not-allowed',
                            pointerEvents: 'none',
                            color: '#1D3D50',
                          }
                    }
                  >
                    {isResend
                      ? (messages['common.resendEmail'] as string)
                      : (messages['common.sendEmail'] as string)}
                  </label>{' '}
                  {!isResend && (
                    <span
                      style={{
                        color: '#1D3D50',
                        width: '50px',
                        display: 'inline-flex',
                      }}
                    >
                      ({formatTime(currentCountdown)})
                    </span>
                  )}
                </span>
              </AppButton>
            </Col>
          </Row>
        </Col>
        <Col xs={24}>
          <AppButton type="primary" onClick={handleLogin}>
            {messages['common.login'] as string}
          </AppButton>
        </Col>
      </Row>
    </div>
  );
};

export default VerifyEmail;

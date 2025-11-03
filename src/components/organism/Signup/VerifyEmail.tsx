import { Col, Image, Row, Spin } from 'antd';
import React, { useEffect } from 'react';
import { useIntl } from 'react-intl';
import { useRouter } from 'next/navigation';
import { useDispatch, useSelector } from 'react-redux';
import { AppState } from '@auth0/auth0-react';

import AppButton from 'components/atoms/AppButton';
import forwardImg from 'assets/icon/forward_pro.svg';
// import forwardImg from 'assets/icon/forward.svg';
import refreshImg from 'assets/icon/refresh_2.svg';
import verifyImg from 'assets/image/vertifyEmail.png';
import successImg from 'assets/image/successEmail.png';
import { formatTime } from 'shared/constants/AppConst';
import { onSetSignupCountdown, onSetSignupEmail } from 'redux/actions/Singup';
import {
  onResendVerifyEmail,
  onSetAuthUserInfo,
  onVerifyEmail,
} from 'redux/actions/Auth';
import { SHOW_MESSAGE } from 'types/actions/Common.action';

const VerifyEmail = () => {
  const { messages } = useIntl();
  const dispatch = useDispatch();
  const router = useRouter();
  const { step, email, countdown } = useSelector<AppState, AppState['signup']>(
    ({ signup }) => signup,
  );
  const [currentCountdown, setCurrentCountdown] = React.useState<number | null>(
    null,
  );
  const [loading, setLoading] = React.useState(false);
  const [isResend, setIsResend] = React.useState(false);
  const [isSuccessEmail, setIsSuccessEmail] = React.useState(false);

  const handleContinue = async () => {
    if (isSuccessEmail) {
      dispatch(onSetSignupEmail(''));
      dispatch(onSetAuthUserInfo(null));
      router.push('/');
      return;
    }
    setLoading(true);
    const res: any = await dispatch(onVerifyEmail({ email: email }));
    setLoading(false);
    const isVerifiedEmail = res?.isVerifiedEmail;
    if (isVerifiedEmail) {
      setIsSuccessEmail(true);
    } else {
      setIsSuccessEmail(false);
      const toastProps = {
        type: 'error',
        message: 'Thông báo',
        description: `Email chưa được xác thực. Vui lòng xác thực email để tiếp tục.`,
      };
      dispatch({ type: SHOW_MESSAGE, payload: toastProps });
    }
  };

  useEffect(() => {
    if (countdown) {
      setCurrentCountdown(countdown);
    }
  }, [countdown]);

  useEffect(() => {
    let timer: NodeJS.Timeout | null = null;
    if (countdown !== null && countdown > 0) {
      timer = setTimeout(() => {
        setCurrentCountdown((prev) => {
          if (prev !== null) {
            const updatedCountdown = prev - 1;
            dispatch(onSetSignupCountdown(updatedCountdown));
            return updatedCountdown;
          }
          return null;
        });
      }, 1000);
    } else if (countdown === 0) {
      setIsResend(true);
      setCurrentCountdown(null);
    }
    return () => {
      if (timer) {
        clearTimeout(timer);
      }
    };
  }, [currentCountdown]);

  const handleBackToLogin = async () => {
    await router.push('/');

    dispatch(onSetAuthUserInfo(null));
  };

  const handleResendEmail = async () => {
    if (!isResend) return;
    const res: any = await dispatch(
      onResendVerifyEmail({
        email: email,
      }),
    );
    if (!res) return;
    setIsResend(false);
    dispatch(onSetSignupCountdown(60));
  };

  const handleChangeEmail = () => {
    dispatch(onSetSignupEmail(''));
    dispatch(onSetAuthUserInfo(null));
  };
  return (
    <div
      className="register login "
      style={{ maxWidth: '440px', width: '100%' }}
    >
      <Row gutter={[0, 24]} className="verification_email">
        {isSuccessEmail && (
          <Col xs={24}>
            <div
              className={`${isSuccessEmail ? 'verification_email__content__success' : 'verification_email__content'}`}
            >
              <h4>Đăng ký thành công</h4>
              <p style={{ marginTop: '12px' }}>
                Trân trọng cảm ơn bạn đã sử dụng dịch vụ tại Prohouzing .
              </p>
            </div>
          </Col>
        )}
        <Col xs={24}>
          <Image
            src={isSuccessEmail ? successImg.src : verifyImg.src}
            loading="lazy"
            alt="Logo"
            preview={false}
          />
        </Col>
        {!isSuccessEmail && (
          <Col xs={24}>
            <div className="verification_email__content">
              <h4>Xác thực email</h4>
              <p>
                Chúng tôi đã gửi email đến địa chỉ <strong>{email}</strong>. Vui
                lòng kiểm tra hộp thư đến hoặc spam để xác thực email và kích
                hoạt tài khoản.
              </p>
            </div>
            <Row
              className="verification_email__cta"
              justify={'center'}
              gutter={[16, 0]}
            >
              <Col className="refresh">
                <AppButton type="text" onClick={handleChangeEmail}>
                  <Image
                    src={refreshImg.src}
                    loading="lazy"
                    alt="Refresh"
                    preview={false}
                  />
                  <span>Thay đổi email</span>
                </AppButton>
              </Col>
              <Col className="forward">
                <AppButton type="text" onClick={handleResendEmail}>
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
                            color: '#316585',
                          }
                    }
                  />
                  <span>
                    <label
                      style={
                        isResend
                          ? { cursor: 'pointer', color: '#316585' }
                          : {
                              opacity: 0.4,
                              cursor: 'not-allowed',
                              pointerEvents: 'none',
                              color: '#316585',
                            }
                      }
                    >
                      {isResend ? 'Gửi lại email' : 'Đã gửi email'}
                    </label>{' '}
                    {!isResend && (
                      <span
                        style={{
                          color: '#316585',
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
        )}
        <Col xs={24}>
          <AppButton type="primary" onClick={handleContinue} loading={loading}>
            {isSuccessEmail ? 'Đăng nhập' : 'Tiếp tục'}
          </AppButton>
        </Col>
        {!isSuccessEmail && (
          <Col xs={24}>
            <div className="verification_email__register">
              <p>{messages['common.backToLogin'] as string}</p>
              <AppButton type="link" onClick={handleBackToLogin}>
                <p style={{ color: '#FF8C1C', textDecoration: 'underline' }}>
                  {messages['common.login'] as string}
                </p>
              </AppButton>
            </div>
          </Col>
        )}
      </Row>
    </div>
  );
};

export default VerifyEmail;

import { Col, Form, Image, Row } from 'antd';
import React, { useEffect, useRef, useState } from 'react';
import { useIntl } from 'react-intl';
import { useGoogleLogin } from '@react-oauth/google';
import { useDispatch, useSelector } from 'react-redux';
import { useRouter } from 'next/navigation';
import { AppState } from '@auth0/auth0-react';

import useFormMessage from '@crema/utility/hooks/useFormMessage';
import AppButton from 'components/atoms/AppButton';
import AppForm from 'components/atoms/AppForm';
import AppFormItem from 'components/atoms/AppFormItem';
import AppInput from 'components/atoms/AppInput';
import Validators from 'shared/validators';
import Google from 'assets/login/google.svg';
import { onLoginByGoogle, onSignup, onVerifyEmail } from 'redux/actions/Auth';
import AppModalV3, { AppModalProps } from 'components/molecules/AppModalV3';
import {
  onCleanSignupState,
  onSetSignupCountdown,
  onSetSignupEmail,
} from 'redux/actions/Singup';
import { onSetSigninEmail, onSetSigninStep } from 'redux/actions/Singin';
import { usePreRenderActions } from '@crema/utility/PreRenderProvider';
import { SigninSteps } from 'types/models/Signin';

export const EnterEmailSteps = {
  EMAIL: 'email',
  PASSWORD: 'password',
} as const;
export type IEnterEmailSteps =
  (typeof EnterEmailSteps)[keyof typeof EnterEmailSteps];

const EnterEmail = () => {
  const dispatch = useDispatch();
  const router = useRouter();
  const { messages } = useIntl();
  const { formatRequiredLabelId: frl } = useFormMessage();
  const [form] = Form.useForm();
  const [modalProps, setModalProps] = useState<AppModalProps>({});
  const [loading, setLoading] = useState<boolean>(false);
  const [disabled, setDisabled] = useState<boolean>(true);
  const emailRef = useRef<any>(null);
  const passwordRef = useRef<any>(null);
  const [step, setStep] = useState<IEnterEmailSteps>('email');
  const { email } = useSelector<AppState, AppState['signup']>(
    ({ signup }) => signup,
  );

  const { getCurrentUserWithToken } = usePreRenderActions();

  useEffect(() => {
    if (step === EnterEmailSteps.EMAIL) {
      emailRef.current?.focus();
      setDisabled(email ? false : true);
    }
    if (step === EnterEmailSteps.PASSWORD) {
      passwordRef.current?.focus();
    }
  }, [step, email]);

  useEffect(() => {
    if (email) {
      form.setFieldValue('email', email);
    }
  }, [email]);

  const values = Form.useWatch([], form);
  useEffect(() => {
    if (!values) return;
    form
      .validateFields({ validateOnly: true })
      .then(() => setDisabled(false))
      .catch(() => setDisabled(true));
  }, [form, values, email]);

  const handleSignup = async (values: any) => {
    setLoading(true);
    switch (step) {
      case EnterEmailSteps.EMAIL: {
        const res: any = await dispatch(onVerifyEmail(values));
        if (!res) {
          setLoading(false);
          return;
        }
        const isExistedAccount = res?.isExistedAccount;
        if (isExistedAccount) {
          setModalProps((prev) => ({
            ...prev,
            open: true,
            title: messages['common.notifications'] as string,
            okText: messages['common.agree'] as string,
            cancelText: messages['common.cancel'] as string,
            children:
              'Email đã đăng ký. Bạn có muốn thực hiện đăng nhập tài khoản không?',
            onOk: () => {
              dispatch(onSetSigninEmail(values.email));
              router.push('/');
            },
            onCancel: () => {
              setModalProps((prev) => ({ ...prev, open: false }));
            },
            onClosable: () => {
              setModalProps((prev) => ({ ...prev, open: false }));
            },
          }));
        } else {
          dispatch(onSetSignupEmail(values.email));
          setStep(EnterEmailSteps.PASSWORD);
        }
        break;
      }

      case EnterEmailSteps.PASSWORD: {
        const res: any = await dispatch(onSignup(values));
        if (!res) break;
        if (res.code === 200) {
          dispatch(onSetSignupCountdown(60));
        }
        break;
      }

      default: {
        break;
      }
    }
    setLoading(false);
  };

  const handleBack = () => {
    switch (step) {
      case EnterEmailSteps.PASSWORD:
        setStep(EnterEmailSteps.EMAIL);
        break;
      case EnterEmailSteps.EMAIL:
        router.push('/');
        break;
    }
  };

  const handleLoginByGoogle = useGoogleLogin({
    onSuccess: async (tokenResponse) => {
      const res: any = await dispatch(
        onLoginByGoogle({
          accessToken: tokenResponse.access_token,
        }),
      );
      if (res) {
        getCurrentUserWithToken();
      }
    },
  });

  const handleBackToLogin = () => {
    dispatch(onCleanSignupState());
    const email = form.getFieldValue('email');
    dispatch(onSetSigninStep(SigninSteps.ENTER_EMAIL));
    dispatch(onSetSigninEmail(email));
    router.push('/');
  };

  return (
    <div
      className="register login"
      style={{ maxWidth: '440px', width: '100%' }}
    >
      <AppModalV3 {...modalProps} />
      <Row gutter={[0, 24]}>
        <Col xs={24}>
          <h1>{messages['common.register'] as string}</h1>
        </Col>
        <Col xs={24}>
          <AppForm form={form} onFinish={handleSignup}>
            <AppFormItem
              normalize={(value) => value.trim()}
              name="email"
              label={frl('common.email')}
              rules={[
                {
                  required: true,
                  message: messages['validator.requiredDefault'] as string,
                },
                {
                  validator: (_, value) => Validators.validateEmail(value),
                  message: 'Địa chỉ email không hợp lệ. Vui lòng kiểm tra lại.',
                },
              ]}
            >
              <AppInput
                ref={emailRef}
                disabled={step === EnterEmailSteps.PASSWORD}
                type="text"
                placeholder={messages['common.emailHint'] as string}
                maxLength={100}
              />
            </AppFormItem>
            {step === EnterEmailSteps.PASSWORD && (
              <>
                <AppFormItem
                  name="password"
                  label={frl('common.password')}
                  rules={[
                    {
                      required: true,
                      message: messages['validator.requiredDefault'] as string,
                    },
                    {
                      validator: (_, value) =>
                        Validators.validatePassword(value),
                    },
                  ]}
                >
                  <AppInput
                    ref={passwordRef}
                    type="password"
                    autoComplete="new-password"
                    placeholder={messages['common.passwordHint'] as string}
                    maxLength={100}
                  />
                </AppFormItem>
                <p className="policy">
                  Bằng việc sử dụng bạn đã đồng ý với{' '}
                  <a href="#">điều khoản sử dụng</a> của Prohouzing .
                </p>
              </>
            )}
            <div className="login__button">
              {step === EnterEmailSteps.PASSWORD && (
                <AppButton
                  type="default"
                  htmlType="button"
                  onClick={handleBack}
                >
                  {messages['common.back'] as string}
                </AppButton>
              )}
              <AppButton
                type="primary"
                htmlType="submit"
                disabled={disabled}
                loading={loading}
              >
                {messages['common.next'] as string}
              </AppButton>
            </div>
          </AppForm>
        </Col>

        <Col xs={24}>
          {step === EnterEmailSteps.EMAIL && (
            <div className="line">
              <div className="line__item" />
              <span>{messages['common.loginOr'] as string}</span>
              <div className="line__item" />
            </div>
          )}

          <div className="login__bottom">
            {step === EnterEmailSteps.EMAIL && (
              <Image
                src={Google.src}
                loading="lazy"
                alt="Logo"
                preview={false}
                onClick={() => handleLoginByGoogle()}
              />
            )}
            <div className="login__register">
              <p>{messages['common.backToLogin'] as string}</p>
              <AppButton type="link" onClick={handleBackToLogin}>
                <p style={{ color: '#FF8C1C', textDecoration: 'underline' }}>
                  {messages['common.login'] as string}
                </p>
              </AppButton>
            </div>
          </div>
        </Col>
      </Row>
    </div>
  );
};

export default EnterEmail;

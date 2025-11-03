import { Col, Form, Image, Row } from 'antd';
import React, { useEffect, useRef, useState } from 'react';
import { useIntl } from 'react-intl';
import { useDispatch, useSelector } from 'react-redux';
import { useRouter } from 'next/navigation';
import { debounce } from 'lodash';
import { useGoogleLogin } from '@react-oauth/google';

import useFormMessage from '@crema/utility/hooks/useFormMessage';
import AppButton from 'components/atoms/AppButton';
import AppForm from 'components/atoms/AppForm';
import AppFormItem from 'components/atoms/AppFormItem';
import AppInput from 'components/atoms/AppInput';
import Validators from 'shared/validators';
import Google from 'assets/login/google.svg';
import {
  onLogin,
  onLoginByGoogle,
  onResendVerifyEmail,
  onSetAccessToken,
  onVerifyEmail,
} from 'redux/actions/Auth';
import { AppState } from 'redux/store';
import AppModalV3, { AppModalProps } from 'components/molecules/AppModalV3';
import { checkValidateForm } from 'utils/FormUtils';
import { SHOW_MESSAGE } from 'types/actions/Common.action';
import { usePreRenderActions } from '@crema/utility/PreRenderProvider';
import { encryptAES } from 'utils/Package';
import { SigninSteps } from 'types/models/Signin';
import { onSetSigninEmail, onSetSigninStep } from 'redux/actions/Singin';
import { ForgetPasswordSteps } from 'types/models/AuthUser';
const EnterEmail = () => {
  const [form] = Form.useForm();
  const emailRef = useRef<any>(null);
  const passwordRef = useRef<any>(null);
  const { messages } = useIntl();
  const { formatRequiredLabelId: frl } = useFormMessage();
  const dispatch = useDispatch();
  const router = useRouter();
  const [disabled, setDisabled] = useState(true);
  const [loading, setLoading] = useState(false);
  const [modalProps, setModalProps] = useState<AppModalProps>({});
  const { step, email } = useSelector<AppState, AppState['signin']>(
    ({ signin }) => signin,
  );
  const { getCurrentUserWithToken } = usePreRenderActions();
  useEffect(() => {
    if (step === SigninSteps.ENTER_EMAIL && emailRef.current)
      emailRef.current.focus();
    if (step === SigninSteps.SETTING_PASSWORD && passwordRef.current) {
      form.setFieldValue('password', '');
      passwordRef.current.focus();
    }
  }, [step]);

  useEffect(() => {
    form.setFieldValue('email', email);
  }, [email]);

  const values = Form.useWatch([], form);
  useEffect(() => {
    form
      .validateFields({ validateOnly: true })
      .then(() => setDisabled(false))
      .catch(() => setDisabled(true));
  }, [form, values]);

  const handleLogin = async (values: any) => {
    const email = values?.email;
    setLoading(true);
    switch (step) {
      case SigninSteps.SETTING_PASSWORD:
        const response: any = await dispatch(onLogin(values));
        const code = response?.code;
        const subCode = response?.subCode;
        if (code === 400) {
          if (subCode === 1001) {
            setModalProps((prev) => ({
              ...prev,
              open: true,
              title: messages['common.notifications'] as string,
              onOk: async () => {
                await dispatch(
                  onResendVerifyEmail({
                    email: email,
                  }),
                );
                setModalProps((prev) => ({ ...prev, open: false }));
              },

              onCancel: () => {
                setModalProps((prev) => ({ ...prev, open: false }));
              },
              onClosable: () => {
                setModalProps((prev) => ({ ...prev, open: false }));
              },
              okText: messages['common.sendVerify'] as string,
              cancelText: messages['common.cancel'] as string,
              children:
                'Tài khoản chưa được xác minh. Vui lòng xác minh email để kích hoạt tài khoản.',
            }));
          } else {
            const toastProps = {
              type: 'error',
              message: 'Thông báo',
              description: response?.message,
            };
            dispatch({ type: SHOW_MESSAGE, payload: toastProps });
          }
          break;
        }
        const accessToken: string = response?.data?.accessToken?.token;
        const refreshToken: string = response?.data?.refreshToken?.token;
        await dispatch(onSetAccessToken({ accessToken, refreshToken }));
        if (code === 200) {
          await getCurrentUserWithToken();
        }
        break;
      default:
        const res: any = await dispatch(onVerifyEmail(values));
        if (!res) break;
        const isExistedAccount = res?.isExistedAccount;
        if (!isExistedAccount) {
          setModalProps({
            open: true,
            title: messages['common.notifications'] as string,
            onOk: async () => {
              const email = form.getFieldValue('email');
              const has = encryptAES(email);
              router.push(`/register?state=${has}`);
              setModalProps((prev) => ({ ...prev, open: false }));
            },
            onCancel: () => {
              setModalProps((prev) => ({ ...prev, open: false }));
            },
            onClosable: () => {
              setModalProps((prev) => ({ ...prev, open: false }));
            },
            okText: messages['common.agree'] as string,
            cancelText: messages['common.cancel'] as string,
            children:
              'Email chưa được đăng ký. Bạn có muốn thực hiện đăng ký tài khoản không?',
          });
          break;
        }
        dispatch(onSetSigninEmail(email));
        dispatch(onSetSigninStep(SigninSteps.SETTING_PASSWORD));
        break;
    }
    setLoading(false);
  };

  const handleForgotPassword = () => {
    const emailValue = form.getFieldValue('email');
    const hasStr = {
      email: emailValue,
      step: ForgetPasswordSteps.SEND_EMAIL,
    };
    const has = emailValue ? encryptAES(JSON.stringify(hasStr)) : '';
    const params = has ? `?state=${has}` : '';
    router.push(`/forgot-password${params}`);
  };

  const handleRegister = () => {
    const emailValue = form.getFieldValue('email');
    const has = emailValue ? encryptAES(emailValue) : '';
    const params = has ? `?state=${has}` : '';
    router.push(`/register${params}`);
  };

  const handleBack = (e: any) => {
    e.preventDefault();
    form.setFieldValue('password', '');
    dispatch(onSetSigninStep(SigninSteps.ENTER_EMAIL));
  };

  const handleFieldsChange = debounce(() => {
    const isValid = checkValidateForm(form, []);
    setDisabled(!isValid);
  }, 200);

  const handleLoginByGoogle = useGoogleLogin({
    onSuccess: async (tokenResponse) => {
      await dispatch(
        onLoginByGoogle({
          accessToken: tokenResponse.access_token,
        }),
      );
      await getCurrentUserWithToken();
    },
  });

  return (
    <Row
      gutter={[0, 24]}
      className="login"
      style={{ maxWidth: '440px', width: '100%' }}
    >
      <AppModalV3 {...modalProps} />
      <Col xs={24}>
        <h1>
          {step === SigninSteps.SETTING_PASSWORD
            ? (messages['common.enterPassword'] as string)
            : (messages['common.login'] as string)}
        </h1>
      </Col>
      <Col xs={24}>
        <AppForm
          form={form}
          onFinish={handleLogin}
          onFieldsChange={handleFieldsChange}
        >
          <AppFormItem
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
            normalize={(value) => value.trim()}
          >
            <AppInput
              ref={emailRef}
              disabled={step === SigninSteps.SETTING_PASSWORD}
              type="text"
              placeholder={messages['common.emailHint'] as string}
              maxLength={100}
            />
          </AppFormItem>
          {step === SigninSteps.SETTING_PASSWORD && (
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
                    validator: (_, value) => Validators.validatePassword(value),
                  },
                ]}
              >
                <AppInput
                  ref={passwordRef}
                  type="password"
                  autoComplete="new-password"
                  placeholder={messages['common.passwordHint'] as string}
                  maxLength={100}
                  onInput={(e: React.ChangeEvent<HTMLInputElement>) => {
                    e.target.value = e.target.value.trimStart();
                  }}
                />
              </AppFormItem>
              <AppButton type="link" onClick={handleForgotPassword}>
                <span style={{ color: '#316585' }}>
                  {messages['common.forgotPassword'] as string}
                </span>
              </AppButton>
            </>
          )}
          <div className="login__button">
            {step === SigninSteps.SETTING_PASSWORD && (
              <AppButton type="default" htmlType="button" onClick={handleBack}>
                {messages['common.back'] as string}
              </AppButton>
            )}
            <AppButton
              type="primary"
              htmlType="submit"
              loading={loading}
              disabled={disabled}
            >
              {messages['common.next'] as string}
            </AppButton>
          </div>
        </AppForm>
      </Col>
      <Col xs={24}>
        <div className="line">
          <div className="line__item" />
          <span>{messages['common.loginOr'] as string}</span>
          <div className="line__item" />
        </div>
        <div className="login__bottom">
          <Image
            src={Google.src}
            loading="lazy"
            alt="Logo"
            preview={false}
            onClick={() => handleLoginByGoogle()}
          />
          <div className="login__register">
            <p>{messages['common.registerDescription'] as string}</p>
            <AppButton type="link" onClick={handleRegister}>
              <p style={{ color: '#FF8C1C', textDecoration: 'underline' }}>
                {messages['common.register'] as string}
              </p>
            </AppButton>
          </div>
        </div>
      </Col>
    </Row>
  );
};

export default EnterEmail;

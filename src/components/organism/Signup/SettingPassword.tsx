import { Col, Form, Row } from 'antd';
import React, { useEffect, useRef, useState } from 'react';
import { useIntl } from 'react-intl';
import { useDispatch, useSelector } from 'react-redux';
import { useRouter } from 'next/navigation';

import useFormMessage from '@crema/utility/hooks/useFormMessage';
import AppButton from 'components/atoms/AppButton';
import AppForm from 'components/atoms/AppForm';
import AppFormItem from 'components/atoms/AppFormItem';
import AppInput from 'components/atoms/AppInput';
import Validators from 'shared/validators';
import {
  onChangePassword,
  onGetProfilesMeFromCMS,
  onSetAuthUserInfo,
  onSkipSetupPassword,
} from 'redux/actions/Auth';
import { AppState } from 'redux/store';
import { onCleanSignupState } from 'redux/actions/Singup';
import { onCleanSigninState } from 'redux/actions/Singin';
import { checkValidateForm } from 'utils/FormUtils';
import { usePreRenderActions } from '@crema/utility/PreRenderProvider';

const SettingPassword = () => {
  const dispatch = useDispatch();
  const router = useRouter();
  const { messages } = useIntl();
  const [form] = Form.useForm();
  const passwordRef = useRef<any>(null);
  const { authUserInfo } = useSelector<AppState, AppState['auth']>(
    ({ auth }) => auth,
  );
  const { getCurrentUserWithToken } = usePreRenderActions();
  const { formatRequiredLabelId: frl } = useFormMessage();
  const [submitLoading, setSubmitLoading] = useState<boolean>(false);
  const [cancelLoading, setCancelLoading] = useState<boolean>(false);
  const [disabled, setDisabled] = useState<boolean>(true);

  useEffect(() => {
    const email = authUserInfo?.email;
    form.setFieldsValue({ email: email, password: '' });
  }, [authUserInfo]);

  useEffect(() => {
    passwordRef?.current?.focus();
  }, []);

  const handleSubmit = async (value: any) => {
    setSubmitLoading(true);
    const payload = {
      oldPassword: '',
      newPassword: value?.password,
      repeatNewPassword: value?.password,
    };
    await dispatch(onChangePassword(payload));
    await dispatch(onGetProfilesMeFromCMS());
    await getCurrentUserWithToken();
    setSubmitLoading(false);
  };

  const handleBackToLogin = async () => {
    router.push('/');
    dispatch(onCleanSigninState());
    dispatch(onCleanSignupState());
    dispatch(onSetAuthUserInfo(null));
  };

  const handleFieldsChange = () => {
    const isValid = checkValidateForm(form, []);
    setDisabled(!isValid);
  };

  const handleUpdateLater = async () => {
    setCancelLoading(true);
    await dispatch(onSkipSetupPassword());
    await dispatch(onGetProfilesMeFromCMS());
    await getCurrentUserWithToken();
    setCancelLoading(false);
  };

  return (
    <>
      <div
        className="register login"
        style={{ maxWidth: '440px', width: '100%' }}
      >
        <Row gutter={[0, 24]}>
          <Col xs={24}>
            <h1>{messages['common.settingPassword'] as string}</h1>
          </Col>
          <Col xs={24}>
            <AppForm
              form={form}
              onFinish={handleSubmit}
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
                    validator: (_, v) => {
                      if (v) return Validators.Email(v);
                    },
                    message: messages['validator.email'] as string,
                  },
                ]}
              >
                <AppInput
                  disabled
                  type="text"
                  placeholder={messages['common.emailHint'] as string}
                />
              </AppFormItem>
              <AppFormItem
                name="password"
                label={frl('common.password')}
                rules={[
                  {
                    validator: (_, value) => {
                      if (!value) {
                        return Promise.reject(
                          new Error(
                            messages['validator.requiredDefault'] as string,
                          ), // Thông báo khi không nhập gì
                        );
                      }

                      if (value && /[^\u0000-\u007F]/.test(value)) {
                        return Promise.reject(
                          new Error(
                            'Mật khẩu ít nhất 8 ký tự bao gồm chữ thường, chữ hoa, số và ký tự đặc biệt.',
                          ),
                        );
                      }

                      if (value.length < 8) {
                        return Promise.reject(
                          new Error(
                            'Mật khẩu ít nhất 8 ký tự bao gồm chữ thường, chữ hoa, số và ký tự đặc biệt.',
                          ),
                        );
                      }

                      const passwordRegex =
                        /^(?=.*[a-z])(?=.*[A-Z])(?=.*[\W_]).+$/;
                      if (!passwordRegex.test(value)) {
                        return Promise.reject(
                          new Error(
                            'Mật khẩu ít nhất 8 ký tự bao gồm chữ thường, chữ hoa, số và ký tự đặc biệt.',
                          ),
                        );
                      }

                      return Promise.resolve();
                    },
                  },
                ]}
              >
                <AppInput
                  type="password"
                  autoComplete="new-password"
                  ref={passwordRef}
                  placeholder={messages['common.passwordHint'] as string}
                  maxLength={100}
                  onInput={(e: React.ChangeEvent<HTMLInputElement>) => {
                    e.target.value = e.target.value.trimStart();
                  }}
                />
              </AppFormItem>
              <p className="policy">
                Bằng việc sử dụng bạn đã đồng ý với{' '}
                <a href="#" target="_blank" rel="noreferrer">
                  điều khoản sử dụng
                </a>{' '}
                của Prohouzing .
              </p>
              <div className="login__button">
                <AppButton
                  type="default"
                  htmlType="button"
                  loading={cancelLoading}
                  onClick={handleUpdateLater}
                >
                  {messages['common.updateLater'] as string}
                </AppButton>
                <AppButton
                  type="primary"
                  htmlType="submit"
                  disabled={disabled}
                  loading={submitLoading}
                >
                  {messages['common.next'] as string}
                </AppButton>
              </div>
            </AppForm>
          </Col>
          <Col xs={24}>
            <div className="login__bottom">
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
    </>
  );
};

export default SettingPassword;

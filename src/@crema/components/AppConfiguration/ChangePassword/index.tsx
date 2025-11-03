import React, { useEffect } from 'react';
import { AppConfigType } from '../types';
import { Col, Row } from 'antd';
import AppForm from 'components/atoms/AppForm';
import AppFormItem from 'components/atoms/AppFormItem';
import useFormMessage from '@crema/utility/hooks/useFormMessage';
import { useDispatch, useSelector } from 'react-redux';
import { useIntl } from 'react-intl';
import AppInput from 'components/atoms/AppInput';
import { AppState } from 'redux/store';
import './styles.scss';

type PropsTypes = {
  form: any;
  activeKey: AppConfigType;
};

const ChangePasswordConfig = (props: PropsTypes) => {
  const { form, activeKey } = props;
  const { formatRequiredLabelId: frl } = useFormMessage();
  const { messages } = useIntl();
  const { authUserInfo } = useSelector<AppState, AppState['auth']>(
    ({ auth }) => auth,
  );

  useEffect(() => {
    if (activeKey === AppConfigType.CHANGE_PASSWORD) {
      form.resetFields();
    }
  }, [activeKey]);

  return (
    <div className={'change_password p-12'}>
      <Row gutter={[24, 12]}>
        <Col xs={24} md={12}>
          <div className={'note'}>
            <h3>Định dạng mật khẩu</h3>
            <span>Vui lòng nhập định dạng mật khẩu hợp lệ, bao gồm:</span>
            <ul>
              <li>Tối thiểu 8 ký tự</li>
              <li>Chữ hoa</li>
              <li>Chữ thường</li>
              <li>Số</li>
              <li>Kí tự đặc biệt</li>
            </ul>
          </div>
        </Col>
        <Col xs={24} md={12}>
          <AppForm form={form}>
            {authUserInfo?.isPasswordInitialized && (
              <AppFormItem
                name="oldPassword"
                label={frl('common.oldPassword')}
                rules={[
                  {
                    required: true,
                    message: messages['validator.requiredDefault'] as string,
                  },
                ]}
              >
                <AppInput
                  type="password"
                  placeholder={messages['common.passwordHint'] as string}
                  autoComplete="new-password"
                  maxLength={100}
                  onInput={(e: React.ChangeEvent<HTMLInputElement>) => {
                    e.target.value = e.target.value.trimStart();
                  }}
                />
              </AppFormItem>
            )}

            <AppFormItem
              name="password"
              label={frl('common.newPassword')}
              // rules={[
              //   {
              //     validator: (_, value) => {
              //       if (!value) {
              //         return Promise.reject(
              //           new Error(
              //             messages['validator.requiredDefault'] as string,
              //           ), // Thông báo khi không nhập gì
              //         );
              //       }

              //       if (value && /[^\u0000-\u007F]/.test(value)) {
              //         return Promise.reject(
              //           new Error(
              //             'Mật khẩu ít nhất 8 ký tự bao gồm chữ thường, chữ hoa, số và ký tự đặc biệt.',
              //           ),
              //         );
              //       }

              //       if (value.length < 8) {
              //         return Promise.reject(
              //           new Error(
              //             'Mật khẩu ít nhất 8 ký tự bao gồm chữ thường, chữ hoa, số và ký tự đặc biệt.',
              //           ),
              //         );
              //       }

              //       const passwordRegex =
              //         /^(?=.*[a-z])(?=.*[A-Z])(?=.*[\W_]).+$/;
              //       if (!passwordRegex.test(value)) {
              //         return Promise.reject(
              //           new Error(
              //             'Mật khẩu ít nhất 8 ký tự bao gồm chữ thường, chữ hoa, số và ký tự đặc biệt.',
              //           ),
              //         );
              //       }

              //       return Promise.resolve();
              //     },
              //   },
              // ]}
              rules={[
                {
                  validator: (_, value) => {
                    if (!value) {
                      return Promise.reject(
                        new Error(
                          messages['validator.requiredDefault'] as string,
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

                    if (!/[A-Z]/.test(value)) {
                      return Promise.reject(
                        new Error(
                          'Mật khẩu ít nhất 8 ký tự bao gồm chữ thường, chữ hoa, số và ký tự đặc biệt.',
                        ),
                      );
                    }

                    if (!/[a-z]/.test(value)) {
                      return Promise.reject(
                        new Error(
                          'Mật khẩu ít nhất 8 ký tự bao gồm chữ thường, chữ hoa, số và ký tự đặc biệt.',
                        ),
                      );
                    }

                    if (!/[0-9]/.test(value)) {
                      return Promise.reject(
                        new Error(
                          'Mật khẩu ít nhất 8 ký tự bao gồm chữ thường, chữ hoa, số và ký tự đặc biệt.',
                        ),
                      );
                    }

                    if (!/[\W_]/.test(value)) {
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
                placeholder={messages['common.newPasswordHint'] as string}
                maxLength={100}
                onInput={(e: React.ChangeEvent<HTMLInputElement>) => {
                  e.target.value = e.target.value.trimStart();
                }}
              />
            </AppFormItem>
            <AppFormItem
              name="confirm"
              label={frl('common.confirmNewPassword')}
              dependencies={['password']}
              hasFeedback
              rules={[
                {
                  required: true,
                  message: messages['validator.requiredDefault'] as string,
                },
                ({ getFieldValue }) => ({
                  validator(_, value) {
                    if (!value || getFieldValue('password') === value) {
                      return Promise.resolve();
                    }
                    return Promise.reject(
                      new Error(
                        messages['validator.requiredComfrimPassword'] as string,
                      ),
                    );
                  },
                }),
              ]}
            >
              <AppInput
                type="password"
                placeholder={messages['common.confirmNewPassword'] as string}
                maxLength={100}
                onInput={(e: React.ChangeEvent<HTMLInputElement>) => {
                  e.target.value = e.target.value.trimStart();
                }}
              />
            </AppFormItem>
          </AppForm>
        </Col>
      </Row>
    </div>
  );
};

export default ChangePasswordConfig;

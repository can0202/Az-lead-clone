import { Col, FormInstance, Image, Row, Spin } from 'antd';
import React, { memo } from 'react';
import { useIntl } from 'react-intl';
import { InfoCircleOutlined } from '@ant-design/icons';

import AppButton from 'components/atoms/AppButton';
import AppInput from 'components/atoms/AppInput';
import AppForm from 'components/atoms/AppForm';
import AppFormItem from 'components/atoms/AppFormItem';
import useFormMessage from '@crema/utility/hooks/useFormMessage';
import Validators from 'shared/validators';

type PropsTypes = {
  form?: FormInstance;
  handleSubmit?: (e: any) => void;
  isLoading?: boolean;
  isFormValid?: boolean;
};

const FormResetPassword = (props: PropsTypes) => {
  const { form, isLoading, isFormValid, handleSubmit } = props;
  const { messages } = useIntl();
  const { formatRequiredLabelId: frl } = useFormMessage();
  return (
    <Row className="verify-error" gutter={[0, 24]}>
      <Col xs={24}>
        <h1 style={{ marginBottom: 0 }}>
          {messages['common.createNewPassword'] as string}
        </h1>
      </Col>
      <Col xs={24}>
        <AppForm form={form} onFinish={handleSubmit}>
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
            label={frl('common.newPassword')}
            rules={[
              {
                required: true,
                message: messages['validator.requiredDefault'] as string,
              },
              {
                validator: (_, value) => Validators.validatePassword(value),
              },
            ]}
            tooltip={{
              title:
                'Mật khẩu ít nhất 8 ký tự bao gồm chữ thường, chữ hoa, số và ký tự đặc biệt',
              icon: <InfoCircleOutlined />,
            }}
            normalize={(value) => value.trim()}
          >
            <AppInput
              maxLength={100}
              autoComplete="new-password"
              type="password"
              placeholder={messages['common.newPasswordHint'] as string}
            />
          </AppFormItem>
          <AppFormItem
            name="confirm"
            dependencies={['password']}
            hasFeedback
            label={frl('common.confirmNewPassword')}
            rules={[
              {
                required: true,
                message: messages['validator.requiredDefault'] as string,
              },
              {
                validator: (_, value) => Validators.validatePassword(value),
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
            normalize={(value) => value.trim()}
          >
            <AppInput
              maxLength={100}
              autoComplete="new-password"
              type="password"
              placeholder={messages['common.confirmNewPassword'] as string}
            />
          </AppFormItem>
          <div className="login__button">
            <AppButton
              loading={isLoading}
              type="primary"
              htmlType="submit"
              disabled={!isFormValid}
            >
              {messages['common.passwordReset'] as string}
            </AppButton>
          </div>
        </AppForm>
      </Col>
    </Row>
  );
};

export default memo(FormResetPassword);

import { Col, Form, Row } from 'antd';
import { useIntl } from 'react-intl';
import { useRouter } from 'next/navigation';
import { useDispatch } from 'react-redux';
import { useEffect, useState } from 'react';

import AppForm from 'components/atoms/AppForm';
import AppFormItem from 'components/atoms/AppFormItem';
import useFormMessage from '@crema/utility/hooks/useFormMessage';
import Validators from 'shared/validators';
import AppInput from 'components/atoms/AppInput';
import AppButton from 'components/atoms/AppButton';
import { onRecoveryPassword } from 'redux/actions/Auth';
import { ForgetPasswordSteps } from 'types/models/AuthUser';
import { encryptAES } from 'utils/Package';

const EnterEmail = ({ email }) => {
  const router = useRouter();
  const [form] = Form.useForm();
  const { messages } = useIntl();
  const dispatch = useDispatch();
  const { formatRequiredLabelId: frl } = useFormMessage();
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (email) {
      form.setFieldsValue({ email });
    }
  }, [email, form, router, dispatch]);

  const handleBackToLogin = () => {
    router.push('/');
  };

  const handleSubmit = async (values: any) => {
    setLoading(true);
    const res: any = await dispatch(onRecoveryPassword(values));
    setLoading(false);
    if (!res) return;
    if (res?.code === 200) {
      const hasStr = {
        email: email,
        step: ForgetPasswordSteps.VERIFY_EMAIL,
      };
      const has = email ? encryptAES(JSON.stringify(hasStr)) : '';
      const params = has ? `?state=${has}` : '';
      router.push(`/forgot-password${params}`);
      localStorage.setItem('VERIFY_EMAIL_TIMEOUT', '60');
    }
  };
  return (
    <Row gutter={[0, 24]} className="login">
      <Col xs={24}>
        <h1 style={{ marginBottom: 0 }}>
          {messages['common.sendEmailVerification'] as string}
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
          <div className="login__button">
            <AppButton
              type="default"
              htmlType="button"
              onClick={handleBackToLogin}
            >
              {messages['common.back'] as string}
            </AppButton>
            <AppButton type="primary" htmlType="submit" loading={loading}>
              {messages['common.sendVerify'] as string}
            </AppButton>
          </div>
        </AppForm>
      </Col>
    </Row>
  );
};

export default EnterEmail;

import { Col, Form, Row } from 'antd';
import { useRouter } from 'next/navigation';
import { useIntl } from 'react-intl';
import { useCallback, useState } from 'react';
import { debounce } from 'lodash';

import useFormMessage from '@crema/utility/hooks/useFormMessage';
import IntlMessages from '@crema/utility/IntlMessages';
import AppForm from 'components/atoms/AppForm';
import AppFormItem from 'components/atoms/AppFormItem';
import AppInput from 'components/atoms/AppInput';
import AppParagraph from 'components/atoms/AppPharagraph';
import AppButton from 'components/atoms/AppButton';
import AppText from 'components/atoms/AppText';
import { checkValidateForm } from 'utils/FormUtils';
import Validators from 'shared/validators';

import { SIGN_UP_STEP } from '../types';
type Props = {
  setStep: (step: SIGN_UP_STEP) => void;
};
const Confirm = (props: Props) => {
  const { setStep } = props;
  const router = useRouter();
  const { messages } = useIntl();
  const [form] = Form.useForm();
  const {
    formatRequiredLabelId: frl,
    formatRequiredMessageId: frm,
    formatSelectRequiredMessageId: fsrm,
  } = useFormMessage();

  const [disabled, setDisabled] = useState(true);

  const handleFieldsChange = useCallback(
    debounce((e) => {
      const optionalFields = [];
      const isValid = checkValidateForm(form, optionalFields);
      setDisabled(!isValid);
    }, 200),
    [],
  );
  return (
    <AppForm form={form} onFieldsChange={handleFieldsChange}>
      <Row gutter={[8, 8]}>
        <Col xs={24}>
          <AppParagraph
            style={{
              fontSize: 24,
              fontWeight: '600',
              height: 32,
              textAlign: 'center',
            }}
          >
            <IntlMessages id="common.submit" />
          </AppParagraph>
        </Col>
        <Col xs={24} style={{ marginBottom: 16 }}>
          <AppParagraph
            type="secondary"
            style={{
              textAlign: 'center',
            }}
          >
            Bổ sung thông tin nhận OTP
          </AppParagraph>
        </Col>
        <Col xs={24}>
          <Row gutter={[16, 16]}>
            <Col xs={24}>
              <AppFormItem
                name={'name'}
                label={frl('common.fullName')}
                rules={[{ required: true, message: frm('common.fullName') }]}
              >
                <AppInput
                  type="text"
                  placeholder={messages['common.fullNameHint'] as string}
                />
              </AppFormItem>
            </Col>
            <Col xs={24}>
              <AppFormItem
                name={'password'}
                label={frl('common.password')}
                rules={[
                  { required: true, message: frm('common.phone') },
                  {
                    validator: (_, v) => Validators.Password(v),
                    message: messages['validator.password'] as string,
                  },
                ]}
              >
                <AppInput
                  autoComplete="new-password"
                  type="password"
                  placeholder={messages['common.passwordHint'] as string}
                />
              </AppFormItem>
            </Col>
            <Col xs={24}>
              <AppFormItem
                name={'captcha'}
                label={frl('common.captcha')}
                rules={[{ required: true, message: frm('common.captcha') }]}
              >
                <AppInput
                  type="text"
                  placeholder={messages['common.captchaHint'] as string}
                />
              </AppFormItem>
            </Col>
            <Col xs={24} style={{ textAlign: 'center' }}>
              <AppButton
                type="primary"
                style={{ width: '100%' }}
                disabled={disabled}
                onClick={() => setStep(SIGN_UP_STEP.CONFIRM_OTP)}
              >
                <IntlMessages id="common.continue" />
              </AppButton>
            </Col>
            <Col xs={24} style={{ textAlign: 'center' }}>
              <AppText>Trở về đăng nhập?</AppText>
              <a
                style={{ marginLeft: 8, textDecoration: 'underline' }}
                onClick={() => router.push('/signin')}
              >
                Đăng nhập
              </a>
            </Col>
          </Row>
        </Col>
      </Row>
    </AppForm>
  );
};
export default Confirm;

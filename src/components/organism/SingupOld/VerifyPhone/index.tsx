import { Col, Divider, Form, Row } from 'antd';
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
  setPhone: (phone: string) => void;
};
const VerifyPhone = (props: Props) => {
  const { setStep, setPhone } = props;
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
            <IntlMessages id="common.signup" />
          </AppParagraph>
        </Col>
        <Col xs={24} style={{ marginBottom: 16 }}>
          <AppParagraph type="secondary" style={{ textAlign: 'center' }}>
            Nhập số điện thoại của bạn để đăng ký tài khoản
          </AppParagraph>
        </Col>
        <Col xs={24}>
          <Row gutter={[16, 16]}>
            <Col xs={24}>
              <AppFormItem
                name={'phone'}
                label={frl('common.phone')}
                rules={[
                  { required: true, message: frm('common.phone') },
                  {
                    validator: (_, v) => Validators.PhoneNumber(v),
                    message: messages['validator.phone'] as string,
                  },
                ]}
              >
                <AppInput
                  onChange={(e) => {
                    setPhone(e.target.value);
                  }}
                  type="text"
                  placeholder={messages['common.phoneHint'] as string}
                />
              </AppFormItem>
            </Col>
            <Col xs={24} style={{ textAlign: 'center' }}>
              <AppButton
                type="primary"
                style={{ width: '100%' }}
                disabled={disabled}
                onClick={() => {
                  setStep(SIGN_UP_STEP.CONFIRM);
                }}
              >
                <IntlMessages id="common.continue" />
              </AppButton>
            </Col>
            <Col xs={24} style={{ textAlign: 'center' }}>
              <AppText>Trở về đăng nhập?</AppText>
              <a
                style={{
                  marginLeft: 8,
                  textDecoration: 'underline',
                  color: '#FF8C1C',
                }}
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
export default VerifyPhone;

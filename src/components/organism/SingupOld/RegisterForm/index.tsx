'use client';
import { Col, Divider, Form, Row } from 'antd';
import Image from 'next/image';
import { useRouter } from 'next/navigation';
import { useIntl } from 'react-intl';
import { useCallback, useState } from 'react';
import { useDispatch } from 'react-redux';
import { debounce } from 'lodash';

import useFormMessage from '@crema/utility/hooks/useFormMessage';
import IntlMessages from '@crema/utility/IntlMessages';
import AppForm from 'components/atoms/AppForm';
import AppFormItem from 'components/atoms/AppFormItem';
import AppInput from 'components/atoms/AppInput';
import AppParagraph from 'components/atoms/AppPharagraph';
import AppText from 'components/atoms/AppText';
import VarsIcon from 'assets/login/vars-id.svg';
import FbIcon from 'assets/login/facebook.svg';
import GoogleIcon from 'assets/login/google.svg';
import AppButton from 'components/atoms/AppButton';
import AppCheckbox from 'components/atoms/AppCheckbox';
import {
  loginWithVarsId,
  useFacebookOAuth,
  useGoogleOAuth,
} from 'hook/useOAuthLogin';
import { SHOW_MESSAGE } from 'types/actions/Common.action';
import Validators from 'shared/validators';
import { checkValidateForm } from 'utils/FormUtils';

import { SIGN_UP_STEP } from '../types';

type Props = {
  setStep: (step: SIGN_UP_STEP) => void;
};
const RegisterForm = (props: Props) => {
  const { setStep } = props;
  const dispatch = useDispatch();
  const router = useRouter();
  const { messages } = useIntl();
  const [form] = Form.useForm();
  const {
    formatRequiredLabelId: frl,
    formatRequiredMessageId: frm,
    formatSelectRequiredMessageId: fsrm,
  } = useFormMessage();

  const [disabled, setDisabled] = useState(true);

  const { signInGoogle } = useGoogleOAuth({
    onSuccess: ({ code }) => {
      const toastProps = {
        type: 'success',
        message: 'Thông báo',
        description: `Đăng nhập bằng google thành công, mã user: ${code}!`,
      };
      dispatch({ type: SHOW_MESSAGE, payload: toastProps });
      setStep(SIGN_UP_STEP.VERIFY_PHONE);
    },
    onError: () => {},
  });

  const { signInFacebook } = useFacebookOAuth({
    onSuccess: ({ userID }) => {
      const toastProps = {
        type: 'success',
        message: 'Thông báo',
        description: `Đăng nhập bằng facebook thành công, mã user: ${userID}!`,
      };
      dispatch({ type: SHOW_MESSAGE, payload: toastProps });
      setStep(SIGN_UP_STEP.VERIFY_PHONE);
    },
    onError: () => {},
  });

  const handleFieldsChange = useCallback(
    debounce(() => {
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
            Bạn là người dùng mới, vui lòng nhập thông tin để đăng ký.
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
                  type="text"
                  placeholder={messages['common.phoneHint'] as string}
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
              <AppFormItem name={'captcha'} label={frl('common.captcha')}>
                <AppInput
                  type="text"
                  placeholder={messages['common.captchaHint'] as string}
                />
              </AppFormItem>
            </Col>
            <Col xs={24}>
              <AppFormItem name={'checkbox'} label={''} valuePropName="checked">
                <AppCheckbox style={{ width: '100%' }}>
                  Tôi xác nhận đồng ý với <a>điều khoản sử dụng</a> của VARs
                  CRM.
                </AppCheckbox>
              </AppFormItem>
            </Col>
            <Col xs={24} style={{ textAlign: 'center' }}>
              <AppButton
                type="primary"
                style={{ width: '100%' }}
                disabled={disabled}
                onClick={() => {
                  setStep(SIGN_UP_STEP.CONFIRM_OTP);
                }}
              >
                <IntlMessages id="common.signup" />
              </AppButton>
            </Col>
          </Row>
        </Col>

        <Divider style={{ margin: '12px 0 4px 0 ' }}>
          <AppText
            style={{
              fontWeight: '400',
              fontSize: 14,
              color: '#6C6868',
              margin: '0 24px',
            }}
          >
            hoặc đăng nhập với
          </AppText>
        </Divider>
        <Col
          xs={24}
          style={{
            textAlign: 'center',
            display: 'flex',
            justifyContent: 'center',
            gap: 12,
          }}
        >
          <Image
            src={VarsIcon}
            alt="VarsIcon"
            onClick={async () => {
              const url = await loginWithVarsId();
              router.push(url);
            }}
          />
          <Image
            src={FbIcon}
            alt="FbIcon"
            onClick={() => {
              signInFacebook();
            }}
          />
          <Image
            src={GoogleIcon}
            alt="GoogleIcon"
            onClick={() => {
              signInGoogle();
            }}
          />
        </Col>
        <Col xs={24} style={{ textAlign: 'center' }}>
          <AppText>Bạn đã có tài khoản?</AppText>
          <a
            style={{ marginLeft: 8, textDecoration: 'underline' }}
            onClick={() => router.push('/signin')}
          >
            Đăng nhập
          </a>
        </Col>
      </Row>
    </AppForm>
  );
};
export default RegisterForm;

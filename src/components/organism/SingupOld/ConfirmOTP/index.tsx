import { Col, Form, Row, Statistic } from 'antd';
import { useIntl } from 'react-intl';
import { useCallback, useState } from 'react';
import { debounce } from 'lodash';

import IntlMessages from '@crema/utility/IntlMessages';
import AppForm from 'components/atoms/AppForm';
import AppParagraph from 'components/atoms/AppPharagraph';
import { OTPInput } from 'components/molecules/OTPInput';
import AppText from 'components/atoms/AppText';
import AppButton from 'components/atoms/AppButton';

import styles from './index.module.scss';
import { SIGN_UP_STEP } from '../types';

type Props = {
  phone: string;
  setStep: (step: SIGN_UP_STEP) => void;
};
const ConfirmOTP = (props: Props) => {
  const { phone, setStep } = props;
  const [form] = Form.useForm();
  const { Countdown } = Statistic;
  const { messages } = useIntl();
  const { generateInput } = OTPInput(6, form);

  const [disabled, setDisabled] = useState(true);
  const [countdownValue, setCountdownValue] = useState(Date.now() + 15 * 1000);

  const [timeout, setTimeOut] = useState(false);

  const handleFieldsChange = useCallback(
    debounce((e) => {
      const isValid = e?.length === 6;
      setDisabled(!isValid);
    }, 200),
    [],
  );

  const handleResendOTP = () => {
    setCountdownValue(Date.now() + 15 * 1000);
    setTimeOut(false);
  };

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
            <IntlMessages id="common.enterOTP" />
          </AppParagraph>
        </Col>
        <Col xs={24}>
          <AppParagraph type="secondary" style={{ textAlign: 'center' }}>
            {messages['common.enterOTPDescription'] as string}{' '}
            <b style={{ color: '#121111' }}>{phone}</b>
          </AppParagraph>
        </Col>
        <Col xs={24} style={{ marginBottom: 16, textAlign: 'center' }}>
          <a onClick={() => setStep(SIGN_UP_STEP.VERIFY_PHONE)}>
            {messages['common.changeNumberPhone'] as string}
          </a>
        </Col>
        <Col
          xs={24}
          style={{ display: 'flex', justifyContent: 'center', gap: 16 }}
        >
          {generateInput()}
        </Col>
        <Col xs={24} className={styles.countdown_otp}>
          <AppText>{messages['common.receiveOTP'] as string}</AppText>
          {timeout ? (
            <AppButton type="link" onClick={handleResendOTP}>
              {messages['common.resend'] as string}
            </AppButton>
          ) : (
            <Countdown
              value={countdownValue}
              format="mm:ss"
              style={{ color: 'red' }}
              onFinish={() => setTimeOut(true)}
            />
          )}
        </Col>
        <Col xs={24} style={{ textAlign: 'center', marginTop: 16 }}>
          <AppButton
            type="primary"
            style={{ width: '100%' }}
            disabled={disabled}
          >
            <IntlMessages id="common.submit" />
          </AppButton>
        </Col>
      </Row>
    </AppForm>
  );
};
export default ConfirmOTP;

import IntlMessages from '@crema/utility/IntlMessages';
import { Col, Form, GetProps, Input, Row, Statistic } from 'antd';
import AppButton from 'components/atoms/AppButton';
import AppForm from 'components/atoms/AppForm';
import AppText from 'components/atoms/AppText';
import { OTPInput } from 'components/molecules/OTPInput';
import { debounce, set } from 'lodash';
import React, { memo, useCallback, useEffect, useState } from 'react';
import styles from './styles.module.scss';
import { useIntl } from 'react-intl';
import AppFormItem from 'components/atoms/AppFormItem';

type PropTypes = {
  user: any;
  isCounting: boolean;
  seconds: number;
  handleResendOTP: (e: any) => void;
  form: any;
  setDisabled: (e: any) => void;
  setOtpCode: (e: any) => void;
  activeTab: any;
  valueType: any;
};

type OTPProps = GetProps<typeof Input.OTP>;

const ConfirmOTP = (props: PropTypes) => {
  const {
    user,
    isCounting,
    seconds,
    handleResendOTP,
    form,
    setDisabled,
    setOtpCode,
    activeTab,
    valueType,
  } = props;
  const { messages } = useIntl();
  const [infoForm, setInfoForm] = useState(null);
  useEffect(() => {
    switch (activeTab) {
      case 'workspace':
        setInfoForm(user?.currentLoginShop);
        break;
      case 'employees':
        setInfoForm(user);
        break;
      case 'personal':
        setInfoForm(user?.currentLoginUser);
        break;

      default:
        break;
    }
  }, [user]);

  const onChange: OTPProps['onChange'] = (text) => {
    setOtpCode(text);
  };
  const onInput: OTPProps['onInput'] = (value) => {
    if (value.length === 6) {
      setDisabled(false);
    } else {
      setDisabled(true);
    }
  };

  const sharedProps: OTPProps = {
    onChange,
    onInput,
  };

  return (
    <AppForm form={form}>
      <Row gutter={[0, 16]} className={styles.confirm_otp}>
        <Col xs={24}>
          {valueType === 'email' ? (
            <p>
              Mã OTP được gửi đến email <strong>{infoForm?.email}</strong>
            </p>
          ) : (
            <p>
              Mã OTP được gửi đến số điện thoại{' '}
              <strong>{infoForm?.phone}</strong>
            </p>
          )}
        </Col>
        <Col
          xs={24}
          style={{ display: 'flex', justifyContent: 'center', gap: 16 }}
        >
          <AppFormItem name="otpCode">
            <Input.OTP variant="filled" {...sharedProps} />
          </AppFormItem>
        </Col>
        <Col xs={24} className={styles.countdown_otp}>
          <AppText>{messages['common.receiveOTP'] as string}</AppText>
          <AppButton
            type="link"
            onClick={() => !isCounting && handleResendOTP(valueType)}
          >
            {isCounting
              ? `00:${seconds.toString().padStart(2, '0')}`
              : (messages['common.resend'] as string)}
          </AppButton>
        </Col>
      </Row>
    </AppForm>
  );
};

export default memo(ConfirmOTP);

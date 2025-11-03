'use client';
import React, { memo, useState } from 'react';

import AppCard from 'components/atoms/AppCard';
import AppParagraph from 'components/atoms/AppPharagraph';
import IntlMessages from '@crema/utility/IntlMessages';

import styles from './style.module.scss';
import RegisterForm from './RegisterForm';
import { SIGN_UP_STEP } from './types';
import VerifyPhone from './VerifyPhone';
import Confirm from './Confirm';
import ConfirmOTP from './ConfirmOTP';

const SignUp = () => {
  const [step, setStep] = useState<SIGN_UP_STEP>(SIGN_UP_STEP.REGISTER_FORM);
  const [phone, setPhone] = useState<string>('');
  return (
    <AppCard className={styles.box_card}>
      {step === SIGN_UP_STEP.REGISTER_FORM && (
        <RegisterForm setStep={setStep} />
      )}
      {step === SIGN_UP_STEP.VERIFY_PHONE && (
        <VerifyPhone setStep={setStep} setPhone={setPhone} />
      )}
      {step === SIGN_UP_STEP.CONFIRM && <Confirm setStep={setStep} />}
      {step === SIGN_UP_STEP.CONFIRM_OTP && (
        <ConfirmOTP setStep={setStep} phone={phone} />
      )}
    </AppCard>
  );
};

export default memo(SignUp);

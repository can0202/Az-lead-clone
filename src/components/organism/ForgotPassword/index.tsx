import React, { useEffect } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';

import './styles.scss';
import {
  ForgetPasswordSteps,
  IForgetPasswordStep,
} from 'types/models/AuthUser';
import { decryptAES } from 'utils/Package';

import EnterEmail from './EnterEmail';
import VerifyEmail from './VerifyEmail';

const ForgotPasswordPage = () => {
  const route = useRouter();
  const [email, setEmail] = React.useState<string>();
  const [step, setStep] = React.useState<IForgetPasswordStep>();
  const searchParams = useSearchParams();

  useEffect(() => {
    const state = window.location.search.split('state=')[1];
    if (state) {
      const jsonString = decryptAES(state);
      const obj = jsonString ? JSON.parse(jsonString) : null;
      const email = obj?.email;
      const step = obj?.step;
      if (!email || !step) {
        route.push('/');
        return;
      }
      setStep(step);
      setEmail(email);
    }
  }, [searchParams]);

  const renderContent = () => {
    switch (step) {
      case ForgetPasswordSteps.SEND_EMAIL:
        return <EnterEmail email={email} />;
      case ForgetPasswordSteps.VERIFY_EMAIL:
        return <VerifyEmail email={email} />;
      default:
    }
  };

  return (
    <div style={{ maxWidth: '440px', width: '100%' }}>{renderContent()}</div>
  );
};

export default ForgotPasswordPage;

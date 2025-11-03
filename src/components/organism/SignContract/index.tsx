import { useState } from 'react';

import Guideline from './Guideline';
export const SignContractSteps = {
  GUIDELINE: 'guideline',
  VERIFY: 'verify',
  APPROVAL: 'approval',
} as const;
export type ISignContractSteps =
  (typeof SignContractSteps)[keyof typeof SignContractSteps];

const SignContract = () => {
  const [step, setStep] = useState();
  return <Guideline setStep={setStep} />;
};

export default SignContract;

export const SignupSteps = {
  ENTER_EMAIL: 'enter-email',
  SETTING_PASSWORD: 'setting-password',
  VERIFY_EMAIL: 'verify-email',
  FIRST_SIGNIN: 'fist-signin',
  CHOOSE_WORKSPACE: 'choose-workspace',
  KYC: 'kyc',
  SIGNATURE: 'signature',
} as const;
export type ISignupStep = (typeof SignupSteps)[keyof typeof SignupSteps];

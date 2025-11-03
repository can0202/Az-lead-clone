export const SigninSteps = {
  ENTER_EMAIL: 'enter-email',
  SETTING_PASSWORD: 'setting-password',
  FIRST_SIGNIN: 'fist-signin',
  CHOOSE_WORKSPACE: 'choose-workspace',
  KYC: 'kyc',
  SIGNATURE: 'signature',
} as const;
export type ISigninStep = (typeof SigninSteps)[keyof typeof SigninSteps];

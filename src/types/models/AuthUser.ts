export interface AuthUser {
  id?: number;
  uid?: string;
  displayName?: string;
  email?: string;
  photoURL?: string;
  token?: string;
  role?: string[] | string;
}

export const ForgetPasswordSteps = {
  SEND_EMAIL: 'send-email',
  VERIFY_EMAIL: 'verify-email',
} as const;
export type IForgetPasswordStep =
  (typeof ForgetPasswordSteps)[keyof typeof ForgetPasswordSteps];

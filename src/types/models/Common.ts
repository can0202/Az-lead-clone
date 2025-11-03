import {
  API_RESPONSE_CODE,
  SUB_CODE_RESPONSE,
} from 'shared/constants/AppVariables';

export interface Common {
  error: string;
  loading: boolean;
  isAppDrawerOpen: boolean;
  updatingContent: boolean;
  message: string;
}

export interface APIResponse {
  code: API_RESPONSE_CODE;
  message?: string;
  subCode?: SUB_CODE_RESPONSE;
  data: any;
}

export enum VerifyType {
  PHONE = 1,
  EMAIL = 2,
}

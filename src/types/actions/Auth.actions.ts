export const SET_CURRENT_USER = 'SET_CURRENT_USER';
export const SET_SHOP_CODE = 'SET_SHOP_CODE';
export const SET_XCRM_TOKEN = 'SET_XCRM_TOKEN';
export const SET_WORK_SPACES = 'SET_WORK_SPACES';
export const SET_ROLES_STORE = 'SET_ROLES_STORE';
export const SET_SHOP_MENU = 'SET_SHOP_MENU';
export const SET_DRAFT_SHOP_CODE = 'SET_DRAFT_SHOP_CODE';

export const GET_CURRENT_USER_SUCCESS = 'GET_CURRENT_USER_SUCCESS';
export const GET_CURRENT_USER_FAILED = 'GET_CURRENT_USER_FAILED';

export const GET_ROLES_PERMISSION_SUCCESS = 'GET_ROLES_PERMISSION_SUCCESS';
export const GET_ROLES_PERMISSION_FAILED = 'GET_ROLES_PERMISSION_FAILED';

// AUTH
export const LOGIN = 'LOGIN';
export const CLEAN_STATE = 'clean_state';
export const CLEAN_XCRM_STATE = 'CLEAN_XCRM_STATE';

export const SET_TOKEN_SUCCESS = 'SET_TOKEN_SUCCESS';
export const SET_TOKEN_FAILED = 'SET_TOKEN_FAILED';

export const SET_CRM_TOKENID = 'SET_CRM_TOKENID';

// NEW AUTH
export const SET_SIGN_IN_EMAIL = 'SET_SIGN_IN_EMAIL';
export const SET_SIGNIN_STEP = 'SET_SIGNIN_STEP';
export const CLEAN_SIGNIN_STATE = 'CLEAN_SIGNIN_STATE';

export const SET_AUTH_USER_INFO = 'SET_AUTH_USER_INFO';

export interface SetAccessTokenActions {
  type: typeof SET_TOKEN_SUCCESS | typeof SET_TOKEN_FAILED;
  payload?: any;
}

export type AuthActionTypes = SetAccessTokenActions;

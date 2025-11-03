import {
  GET_CURRENT_USER_FAILED,
  GET_CURRENT_USER_SUCCESS,
  GET_ROLES_PERMISSION_FAILED,
  GET_ROLES_PERMISSION_SUCCESS,
  SET_CURRENT_USER,
  SET_ROLES_STORE,
  SET_SHOP_CODE,
  SET_SHOP_MENU,
  SET_TOKEN_SUCCESS,
  SET_WORK_SPACES,
  SET_XCRM_TOKEN,
  CLEAN_STATE,
  LOGIN,
  SET_TOKEN_FAILED,
  SET_CRM_TOKENID,
  SET_DRAFT_SHOP_CODE,
  CLEAN_XCRM_STATE,
  SET_AUTH_USER_INFO,
} from 'types/actions/Auth.actions';
import { SELECT_WORKSPACE } from 'types/actions/Common.action';

export type InitialStateType = {
  loading: boolean;
  profile: any;
  error: any;
  accessToken: string | null;
  refreshToken: string | null;
  isAuthenticated: boolean;
  currentUser: any | null;
  shopCode: null | string;
  draftShopCode: null | string;
  xcrmtoken: null | string;
  workspaces: any | null;
  roles: any | null;
  menu: any;
  identifyEmployee: any;
  menuPermissions: any;
  crmtokenId: string | null;
  selectWorkspace: any | null;
  isFirstLogin: boolean;
  authUserInfo: any;
};

const initialState: InitialStateType = {
  loading: false,
  profile: null,
  error: null,
  accessToken: null,
  refreshToken: null,
  isAuthenticated: false,
  shopCode: null,
  draftShopCode: null,
  currentUser: null,
  workspaces: null,
  roles: null,
  menu: null,
  xcrmtoken: null,
  identifyEmployee: null,
  menuPermissions: null,
  crmtokenId: null,
  selectWorkspace: null,
  isFirstLogin: null,
  authUserInfo: null,
};

const authReducer = (state = initialState, action: any) => {
  switch (action.type) {
    case SET_AUTH_USER_INFO: {
      return {
        ...state,
        authUserInfo: action.payload,
      };
    }
    case SELECT_WORKSPACE: {
      return {
        ...state,
        selectWorkspace: action.payload.selectWorkspace,
      };
    }
    case SET_CRM_TOKENID: {
      return {
        ...state,
        crmtokenId: action.payload.crmtokenId,
      };
    }
    case GET_ROLES_PERMISSION_SUCCESS: {
      return {
        ...state,
        menuPermissions: action.payload.menuPermissions,
      };
    }
    case GET_ROLES_PERMISSION_FAILED: {
      return {
        ...state,
        menuPermissions: null,
      };
    }

    case GET_CURRENT_USER_SUCCESS: {
      return {
        ...state,
        currentUser: action.payload.user,
        roles: action.payload.roles,
        menu: action.payload.menu,
        xcrmtoken: action.payload.xcrmtoken,
        identifyEmployee: action.payload.identifyEmployee,
        isFirstLogin: action.payload.isFirstLogin,
      };
    }
    case GET_CURRENT_USER_FAILED: {
      return {
        ...state,
        currentUser: null,
        roles: null,
        menu: null,
        xcrmtoken: null,
        identifyEmployee: null,
      };
    }
    case SET_SHOP_CODE: {
      return {
        ...state,
        shopCode: action.payload,
        draftShopCode: action.payload,
      };
    }

    case SET_DRAFT_SHOP_CODE: {
      return {
        ...state,
        draftShopCode: action.payload,
      };
    }

    case SET_SHOP_MENU: {
      return {
        ...state,
        menu: action.payload,
      };
    }
    case SET_XCRM_TOKEN: {
      return {
        ...state,
        xcrmtoken: action.payload,
      };
    }
    case SET_CURRENT_USER: {
      return {
        ...state,
        currentUser: action.payload,
      };
    }
    case SET_WORK_SPACES: {
      return {
        ...state,
        workspaces: action.payload,
      };
    }
    case SET_ROLES_STORE: {
      return {
        ...state,
        roles: action.payload,
      };
    }
    case SET_TOKEN_SUCCESS: {
      return {
        ...state,
        accessToken: action.payload?.accessToken,
        refreshToken: action.payload?.refreshToken,
        isAuthenticated: true,
        error: null,
      };
    }
    case SET_TOKEN_FAILED: {
      return {
        ...state,
        accessToken: null,
        refreshToken: null,
        isAuthenticated: false,
      };
    }
    case LOGIN: {
      return {
        ...state,
        loading: true,
      };
    }
    case CLEAN_XCRM_STATE: {
      return {
        ...state,
        xcrmtoken: null,
      };
    }
    case CLEAN_STATE:
      return initialState;
    default:
      return state;
  }
};
export default authReducer;

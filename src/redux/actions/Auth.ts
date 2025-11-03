import API from 'api/Request';
import { API_ENDPOINTS } from 'services/apiUrl';
import {
  GET_CURRENT_USER_FAILED,
  GET_CURRENT_USER_SUCCESS,
  SET_CURRENT_USER,
  SET_ROLES_STORE,
  SET_SHOP_CODE,
  SET_SHOP_MENU,
  SET_WORK_SPACES,
  SET_XCRM_TOKEN,
  CLEAN_STATE,
  SET_TOKEN_SUCCESS,
  SET_TOKEN_FAILED,
  SET_CRM_TOKENID,
  SET_DRAFT_SHOP_CODE,
  SET_AUTH_USER_INFO,
  CLEAN_SIGNIN_STATE,
} from 'types/actions/Auth.actions';
import { SHOW_MESSAGE } from 'types/actions/Common.action';
import { REQUEST_MUTED } from 'api/RequestEnum';
import { CLEAN_SIGNUP_STATE } from 'types/actions/Signup.actions';

export const onSetShopCode = (code: string) => {
  return (dispatch: any) => {
    dispatch({
      type: SET_SHOP_CODE,
      payload: code,
    });
  };
};

export const onSetDraftShopCode = (code: string) => {
  return (dispatch: any) => {
    dispatch({
      type: SET_DRAFT_SHOP_CODE,
      payload: code,
    });
  };
};

export const onSetXCRMToken = (xcrmtoken: string) => {
  return (dispatch: any) => {
    dispatch({
      type: SET_XCRM_TOKEN,
      payload: xcrmtoken,
    });
  };
};

export const onSetCurrentUser = (user: any) => {
  return (dispatch: any) => {
    dispatch({
      type: SET_CURRENT_USER,
      payload: user,
    });
  };
};

export const onSetRolesStore = (roles: any) => {
  return (dispatch: any) => {
    dispatch({
      type: SET_ROLES_STORE,
      payload: roles,
    });
  };
};

export const onRefreshToken = (oldRefreshToken: string) => {
  return async (dispatch: any) => {
    try {
      return true;
    } catch (_error) {
      return false;
    }
  };
};

export const onGetProfilesMeFromCMS = () => {
  return async (dispatch: any) => {
    try {
      const res = await API.get(API_ENDPOINTS.user.list_profile, {});
      const authUserInfo = res?.data?.data;
      await dispatch(onSetAuthUserInfo(authUserInfo));
      return res?.data?.data;
    } catch (error) {
      await dispatch(onSetAuthUserInfo(null));
      return null;
    }
  };
};

export const onGetWorkspaces = () => {
  return async (dispatch: any) => {
    try {
      const res = await API.get(API_ENDPOINTS.auth.get_workspaces);
      return res?.data?.data;
    } catch (error) {
      dispatch(onSetWorkspaces(null));
      dispatch({ type: CLEAN_STATE });
      const toastProps = {
        type: 'error',
        message: 'Thông báo',
        description: error?.message || `Có lỗi xảy ra!`,
      };
      dispatch({ type: SHOW_MESSAGE, payload: toastProps });
      return [];
    }
  };
};

export const onSetWorkspaces = (workspaces: Array<any> | null) => {
  return async (dispatch: any) => {
    dispatch({
      type: SET_WORK_SPACES,
      payload: workspaces,
    });
  };
};

export const onGetShopRoles = (draftShopCode?: string) => {
  return async (dispatch: any) => {
    try {
      const config = {
        headers: {
          draftShopCode: draftShopCode,
        },
      };
      dispatch({
        type: SET_DRAFT_SHOP_CODE,
        payload: draftShopCode,
      });
      const res = await API.get(API_ENDPOINTS.auth.get_employees_me, config);
      return res?.data?.data?.data;
    } catch (error) {
      return [];
    }
  };
};

export const onGetSetXCrmTokenByDepartmentCode = (departmentCode: string) => {
  return async (dispatch: any) => {
    try {
      const res = await API.get(
        API_ENDPOINTS.auth.get_my_employee_department_info.replace(
          '{departmentCode}',
          departmentCode,
        ),
      );
      const xcrmtoken = res?.data?.data?.xcrmtoken;
      const crmtokenId: string = res?.data?.data?.crmtokenId;
      await dispatch(onSetXCRMToken(xcrmtoken));
      await dispatch({
        type: SET_CRM_TOKENID,
        payload: { crmtokenId },
      });
      return res;
    } catch (error) {
      const toastProps = {
        type: 'error',
        message: 'Thông báo',
        description: error?.message || `Có lỗi xảy ra, vui lòng kiểm tra lại!`,
      };
      dispatch({ type: SHOW_MESSAGE, payload: toastProps });
      dispatch({ type: CLEAN_STATE });
      return false;
    }
  };
};

export const onGetCurrentUser = () => {
  return async (dispatch: any) => {
    try {
      const res = await API.get(API_ENDPOINTS.auth.get_current_user);
      const user = {
        ...res?.data?.data?.employee,
        isOnKyc: res?.data?.data?.isOnKyc,
        isOnSignature: res?.data?.data?.isOnSignature,
        employeeStatus: res?.data?.data?.status,
      };
      const roles = user?.workSpaces; // roles name is workSpaces
      const xcrmtoken = res?.data?.data?.xcrmtoken;
      const menu = res?.data?.data?.menu ?? [];
      const identifyEmployee = res?.data?.data?.identifyEmployee;
      const crmtokenId: string = res?.data?.data?.crmtokenId;
      const isFirstLogin = user?.currentLoginUser?.isFirstTimeLogin;
      dispatch({
        type: SET_CRM_TOKENID,
        payload: { crmtokenId },
      });
      dispatch({
        type: GET_CURRENT_USER_SUCCESS,
        payload: {
          user,
          roles,
          menu,
          xcrmtoken,
          identifyEmployee,
          isFirstLogin,
        },
      });
      return user;
    } catch (error) {
      dispatch({
        type: GET_CURRENT_USER_FAILED,
      });
      return null;
    }
  };
};

export const onUpdateUserAndWorkspace = (payload: any) => {
  return async (dispatch: any) => {
    try {
      return await API.patch(API_ENDPOINTS.user.update_user_workspace, payload);
    } catch (error: any) {
      const toastProps = {
        type: 'error',
        message: 'Thông báo',
        description: error?.message || 'Cập nhật thông tin thất bại!',
      };
      dispatch({ type: SHOW_MESSAGE, payload: toastProps });
      return false;
    }
  };
};

export const onLogout = (refreshToken: any) => {
  return async (dispatch: any) => {
    try {
      const config: any = {
        REQUEST_MUTED,
      };
      const reqParams = {
        clientId: process.env.REACT_APP_SSO_CLIENT_ID,
        clientSecret: process.env.REACT_APP_SSO_CLIENT_SECRET,
        refreshToken: refreshToken,
      };
      localStorage.removeItem('accountForm');
      localStorage.removeItem('accountFileAttachments');

      await Promise.all([
        API.post(API_ENDPOINTS.auth.logout, reqParams, config),
        dispatch({ type: CLEAN_STATE }),
        dispatch({ type: CLEAN_SIGNIN_STATE }),
        dispatch({ type: CLEAN_SIGNUP_STATE }),
      ]);
      return true;
    } catch (_error) {
      return false;
    }
  };
};

export const onLogoutAll = (accessToken: any) => {
  return async (dispatch: any) => {
    try {
      const reqParams = {
        sessionToken: accessToken,
      };
      const config = {
        baseURL: process.env.BASE_SSO_URL,
        REQUEST_MUTED: true,
      };
      await API.post(API_ENDPOINTS.auth.logout_all, reqParams, config);
      dispatch({
        type: CLEAN_STATE,
      });
      return true;
    } catch (_error) {
      dispatch({
        type: CLEAN_STATE,
      });
      return false;
    }
  };
};

export const onGetMenu = () => {
  return async (dispatch: any) => {
    try {
      const res = await API.get(API_ENDPOINTS.auth.get_menu);
      const menu = res?.data?.data;
      dispatch({
        type: SET_SHOP_MENU,
        payload: menu,
      });
      return menu;
    } catch (_error) {
      return null;
    }
  };
};

export const onCheckValidUser = async () => {
  try {
    const res = await API.get(API_ENDPOINTS.auth.check_valid_user);
    return res?.status === 200;
  } catch (_error) {
    return false;
  }
};
export const onUpdateCurrentUser = (payload: any) => {
  return async (dispatch: any) => {
    try {
      const reqParams = {
        userName: payload.userName ? payload.userName : null,
        workSpace: payload.workSpace ? payload.workSpace : null,
        name: payload.name ? payload.name : null,
        email: payload.email ? payload.email : null,
        province: payload.province
          ? {
              code: payload.province,
            }
          : null,
        district: payload.district ? { code: payload.district } : null,
        wards: payload.wards ? { code: payload.wards } : null,
        street: payload.street ? payload.street : null,
      };
      return await API.patch(API_ENDPOINTS.auth.update_current_user, reqParams);
    } catch (error: any) {
      const toastProps = {
        type: 'error',
        message: 'Thông báo',
        description: error?.message || 'Cập nhật thông tin thất bại!',
      };
      dispatch({ type: SHOW_MESSAGE, payload: toastProps });
      return false;
    }
  };
};

export const onUpdateCurrentUserFirstLogin = (payload: any) => {
  return async (dispatch: any) => {
    try {
      const config: any = {
        REQUEST_MUTED,
      };
      const reqParams = {
        employee: {
          name: payload.name,
        },
        shop: {
          name: payload.workspace,
        },
        user: {
          name: payload.name,
        },
      };
      return await API.patch(
        API_ENDPOINTS.auth.update_current_user,
        reqParams,
        config,
      );
    } catch (error: any) {
      const toastProps = {
        type: 'error',
        message: 'Thông báo',
        description: error?.message || 'Cập nhật thông tin thất bại!',
      };
      dispatch({ type: SHOW_MESSAGE, payload: toastProps });
      return false;
    }
  };
};

export const onSkipUpdateCurrentUserFirstLogin = () => {
  return async (dispatch: any) => {
    try {
      const reqParams = {
        skipUpdate: true,
      };
      const config: any = {
        REQUEST_MUTED,
      };

      return await API.patch(
        API_ENDPOINTS.auth.update_current_user,
        reqParams,
        config,
      );
    } catch (error: any) {
      return false;
    }
  };
};

export const onVerifyEmail = (payload: any) => {
  return async (dispatch: any) => {
    try {
      const config: any = {
        REQUEST_MUTED,
      };
      const newPayload = {
        email: payload?.email,
        token: payload?.token,
      };
      const res = await API.post(
        API_ENDPOINTS.auth.verify_email,
        newPayload,
        config,
      );
      return res?.data?.data;
    } catch (error) {
      return null;
    }
  };
};

export const onResendVerifyEmail = (payload: any) => {
  return async (dispatch: any) => {
    try {
      const email = payload?.email;
      const res = await API.post(
        API_ENDPOINTS.auth.resend_verify_email,
        payload,
      );
      const toastProps = {
        type: 'success',
        message: 'Thông báo',
        description: `Chúng tôi đã gửi email xác minh đến địa chỉ: ${email}`,
      };
      dispatch({ type: SHOW_MESSAGE, payload: toastProps });
      return res?.data;
    } catch (error) {
      const toastProps = {
        type: 'error',
        message: 'Thông báo',
        description:
          error?.message ||
          `Gửi email xác minh thất bại. Vui lòng kiểm tra lại.`,
      };
      dispatch({ type: SHOW_MESSAGE, payload: toastProps });
      return false;
    }
  };
};

export const onLogin = (payload: any) => {
  const newPayload = {
    clientId: process.env.REACT_APP_SSO_CLIENT_ID,
    clientSecret: process.env.REACT_APP_SSO_CLIENT_SECRET,
    method: 'email',
    payload: {
      email: payload?.email,
      password: payload?.password,
    },
  };
  const config: any = {
    REQUEST_MUTED,
  };
  return async (dispatch: any) => {
    try {
      const res = await API.post(API_ENDPOINTS.auth.login, newPayload, config);
      const accessToken = res?.data?.data?.accessToken?.token;
      const refreshToken = res?.data?.data?.refreshToken?.token;
      const authUserInfo = res?.data?.data?.authUserInfo;
      await dispatch(onSetAccessToken({ accessToken, refreshToken }));
      await dispatch(onSetAuthUserInfo(authUserInfo));
      return res?.data;
    } catch (error) {
      return error?.response?.data;
    }
  };
};

export const onLoginByGoogle = (payload: any) => {
  const newPayload = {
    clientId: process.env.REACT_APP_SSO_CLIENT_ID,
    clientSecret: process.env.REACT_APP_SSO_CLIENT_SECRET,
    method: 'google-oauth',
    payload: payload,
  };
  const config: any = {
    REQUEST_MUTED,
  };

  return async (dispatch: any) => {
    try {
      const res = await API.post(API_ENDPOINTS.auth.login, newPayload, config);
      const accessToken = res?.data?.data?.accessToken?.token;
      const refreshToken = res?.data?.data?.refreshToken?.token;
      const authUserInfo = res?.data?.data?.authUserInfo;
      await dispatch(onSetAccessToken({ accessToken, refreshToken }));
      await dispatch(onSetAuthUserInfo(authUserInfo));
      return res?.data;
    } catch (error) {
      const toastProps = {
        type: 'error',
        message: 'Thông báo',
        description: error?.message || `Có lỗi xảy ra, vui lồng thử lại!`,
      };
      dispatch({ type: SHOW_MESSAGE, payload: toastProps });
      return error;
    }
  };
};

export const onVerifyOTP = (payload: any) => {
  return async (dispatch: any) => {
    try {
      const config: any = {
        REQUEST_MUTED,
      };
      const newPayload = {
        otpValue: payload.otpValue,
        object: payload.object,
        type: payload.type,
      };
      const res = await API.post(
        API_ENDPOINTS.otp.verify_otp,
        newPayload,
        config,
      );
      return res?.data;
    } catch (error) {
      const toastProps = {
        type: 'error',
        message: 'Thông báo',
        description: error?.message || 'Có lỗi xảy ra, vui lòng thử lại!',
      };
      dispatch({ type: SHOW_MESSAGE, payload: toastProps });
      return false;
    }
  };
};

export const onResendVerifyOTP = (payload: any) => {
  return async (dispatch: any) => {
    try {
      const config: any = {
        REQUEST_MUTED,
      };
      const newPayload = {
        object: payload.object,
        type: payload.type,
      };
      const res = await API.post(
        API_ENDPOINTS.otp.request_otp,
        newPayload,
        config,
      );
      return res?.data;
    } catch (error) {
      return false;
    }
  };
};

export const onSignup = (payload: any) => {
  const newPayload = {
    email: payload?.email,
    password: payload?.password,
  };
  const config: any = {
    REQUEST_MUTED,
  };
  return async (dispatch: any) => {
    try {
      const res = await API.post(API_ENDPOINTS.auth.signup, newPayload, config);
      const authUserInfo = res?.data?.data?.authUserInfo;
      dispatch(onSetAuthUserInfo(authUserInfo));
      return res?.data;
    } catch (error) {
      const toastProps = {
        type: 'error',
        message: 'Thông báo',
        description:
          error?.message || 'Đăng ký thất bại. Vui lòng kiểm tra lại.',
      };
      dispatch({ type: SHOW_MESSAGE, payload: toastProps });
      return false;
    }
  };
};

export const onChangePassword = (payload: any) => {
  const newPayload = {
    oldPassword: payload?.oldPassword,
    newPassword: payload?.newPassword,
    repeatNewPassword: payload?.repeatNewPassword,
  };
  const config: any = {
    REQUEST_MUTED,
  };

  return async (dispatch: any) => {
    try {
      const res = await API.post(
        API_ENDPOINTS.auth.change_password,
        newPayload,
        config,
      );
      console.log('res', res);
      return res?.data;
    } catch (error) {
      console.log('error', error);
      const toastProps = {
        type: 'error',
        message: 'Thông báo',
        description: error?.message || 'Có lỗi xảy ra, vui lòng thử lại!',
      };
      dispatch({ type: SHOW_MESSAGE, payload: toastProps });
      return error;
    }
  };
};

export const onRecoveryPassword = (payload: any) => {
  const newPayload = {
    email: payload?.email,
  };
  const config: any = {
    REQUEST_MUTED,
  };

  return async (dispatch: any) => {
    try {
      const res = await API.post(
        API_ENDPOINTS.auth.recovery_password,
        newPayload,
        config,
      );
      return res?.data;
    } catch (error) {
      const toastProps = {
        type: 'error',
        message: 'Thông báo',
        description:
          error?.message ||
          'Gửi email xác minh thất bại. Vui lòng kiểm tra lại.',
      };
      dispatch({ type: SHOW_MESSAGE, payload: toastProps });
      return false;
    }
  };
};

export const onResetPassword = (payload: any) => {
  const newPayload = {
    token: payload?.token,
    password: payload?.password,
  };
  const config: any = {
    REQUEST_MUTED,
  };

  return async (dispatch: any) => {
    try {
      const res = await API.post(
        API_ENDPOINTS.auth.reset_password,
        newPayload,
        config,
      );
      return res?.data;
    } catch (error) {
      return error;
    }
  };
};

export const onVerificationToken = (payload: any) => {
  const newPayload = {
    token: payload?.token,
  };
  const config: any = {
    REQUEST_MUTED,
  };

  return async (dispatch: any) => {
    try {
      const res = await API.post(
        API_ENDPOINTS.auth.verification_email,
        newPayload,
        config,
      );
      return res?.data;
    } catch (error) {
      return error;
    }
  };
};

export const onSetAccessToken = (payload: {
  accessToken: string;
  refreshToken: string;
}) => {
  return (dispatch) => {
    dispatch({
      type: SET_TOKEN_SUCCESS,
      payload: {
        accessToken: payload.accessToken,
        refreshToken: payload.refreshToken,
      },
    });
  };
};

export const onSetAuthUserInfo = (payload: any) => {
  return (dispatch) => {
    dispatch({
      type: SET_AUTH_USER_INFO,
      payload,
    });
  };
};

export const onSkipSetupPassword = () => {
  return async (dispatch: any) => {
    try {
      return await API.post(API_ENDPOINTS.auth.skip_setup_password, {});
    } catch (error: any) {
      return false;
    }
  };
};

const base64ToBlob = (base64: string, mimeType: string) => {
  const byteCharacters = atob(base64.split(',')[1]); // Tách phần dữ liệu base64
  const byteArrays = [];

  for (let offset = 0; offset < byteCharacters.length; offset += 1024) {
    const slice = byteCharacters.slice(offset, offset + 1024);
    const byteNumbers = new Array(slice.length);
    for (let i = 0; i < slice.length; i++) {
      byteNumbers[i] = slice.charCodeAt(i);
    }
    byteArrays.push(new Uint8Array(byteNumbers));
  }

  return new Blob(byteArrays, { type: mimeType });
};
// Hàm chuyển đổi base64 thành file
const base64ToFile = (base64: string, filename: string, mimeType: string) => {
  const byteCharacters = atob(base64.split(',')[1]); // Tách phần dữ liệu base64
  const byteArrays = new Uint8Array(byteCharacters.length);

  // Chuyển đổi base64 thành byte array
  for (let i = 0; i < byteCharacters.length; i++) {
    byteArrays[i] = byteCharacters.charCodeAt(i);
  }

  // Tạo file từ byte array
  return new File([byteArrays], filename, { type: mimeType });
};

export const onVerificationSignature = (base64: any) => {
  return async (dispatch: any) => {
    try {
      const res = await API.post(API_ENDPOINTS.auth.verify_signature, {
        file: base64,
      });
      return res?.data;
    } catch (error: any) {
      const toastProps = {
        type: 'error',
        message: 'Thông báo!',
        description: error?.message || 'Bạn đã ký giao ước thất bại',
      };
      dispatch({ type: SHOW_MESSAGE, payload: toastProps });
      return false;
    }
  };
};

export const onVerifyAccount = (payload: any) => {
  return async (dispatch: any) => {
    try {
      const reqParams = {
        name: payload.name,
        birthday: payload.birthday,
        createdDatePersonalId: payload.createdDatePersonalId,
        personalId: payload.personalId,
        fileAttachments: payload.fileAttachments,
      };
      return await API.patch(API_ENDPOINTS.auth.verify_account, reqParams);
    } catch (error: any) {
      const toastProps = {
        type: 'error',
        message: 'Thông báo',
        description: error?.message || 'Xác thực thất bại!',
      };
      dispatch({ type: SHOW_MESSAGE, payload: toastProps });
      return false;
    }
  };
};

export const onGetEmployeeVerificationDetail = (code?: string) => {
  return async (dispatch: any) => {
    try {
      const res = await API.get(
        API_ENDPOINTS.auth.get_employees_detail_verification,
        {
          params: {
            code: code,
          },
        },
      );
      return res?.data?.data;
    } catch (_error) {
      return null;
    }
  };
};

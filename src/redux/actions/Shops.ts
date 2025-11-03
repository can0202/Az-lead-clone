import { API_ENDPOINTS } from 'services/apiUrl';
import API from 'api/Request';
import { SHOW_MESSAGE } from 'types/actions/Common.action';
import { REQUEST_MUTED } from 'api/RequestEnum';

export const onGetAllShopCooperated = () => {
  return async (dispatch: any) => {
    try {
      const res = await API.get(API_ENDPOINTS.shops.get_cooperated_all);
      return res?.data?.data;
    } catch (_error) {
      return null;
    }
  };
};

export type UpdateDefaultAccountType = {
  isAutoLogin: boolean;
  employeeDepartmentKey: string;
};
export const onUpdateDefaultAccount = (payload: UpdateDefaultAccountType) => {
  return async (dispatch: any) => {
    try {
      const reqParams = {
        isAutoLogin: payload?.isAutoLogin ? true : false,
        employeeDepartmentKey: payload?.employeeDepartmentKey,
      };
      const res = await API.patch(
        API_ENDPOINTS.shops.update_default_account,
        reqParams,
      );
      return res?.data;
    } catch (error) {
      dispatch({
        type: SHOW_MESSAGE,
        payload: {
          type: 'error',
          message: 'Thông báo',
          description: error?.message || 'Cấu hình tài khoản thất bại!',
        },
      });
      return null;
    }
  };
};

export const onUpdateAvatarShop = (file: any) => {
  return async (dispatch: any) => {
    try {
      const fmData = new FormData();
      const config = {
        headers: {
          'Content-Type': 'multipart/form-data',
          'Accept-Language': 'vi-VN,en;q=0.9',
        },
        REQUEST_MUTED,
      };
      fmData.append('upload', file);
      const res: any = await API.patch(
        API_ENDPOINTS.shops.update_avatar_shop,
        fmData,
        config,
      );
      return res?.data?.data;
    } catch (error) {
      dispatch({
        type: 'SHOW_MESSAGE',
        payload: {
          type: 'error',
          message: 'Thông báo',
          description: error?.message,
        },
      });
      return false;
    }
  };
};

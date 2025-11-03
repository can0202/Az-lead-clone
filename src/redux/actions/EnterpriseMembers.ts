import { API_ENDPOINTS } from 'services/apiUrl';
import API from 'api/Request';
import { SHOW_MESSAGE } from 'types/actions/Common.action';
import { SET_ENTERPRISE_MEMBER_DRAWER_INFO } from 'types/actions/EnterpriseMember.action';
import { REQUEST_MUTED } from 'api/RequestEnum';
export enum INVITEMODE {
  INVITE = '1',
  MEMBERS = '0',
}

export enum APPROVE_STATUS {
  APPROVED = '1',
  REJECTED = '3',
}
export const onGetShopCooperated = (inviteMode: INVITEMODE) => {
  return async (dispatch: any) => {
    try {
      const reqParams = {
        inviteMode: inviteMode,
      };
      const res = await API.get(API_ENDPOINTS.shops.get_cooperated, {
        params: reqParams,
      });
      return res?.data?.data;
    } catch (error) {
      return [];
    }
  };
};

export const onApproveInvite = (payload: any) => {
  return async (dispatch: any) => {
    try {
      const reqParams = {
        id: payload?.id,
        status: payload?.status,
      };

      return await API.post(API_ENDPOINTS.shops.approve_invite, reqParams);
    } catch (error) {
      return false;
    }
  };
};

export const onSetEnterpriseMemberDrawerInfo = (info: any) => {
  return (dispatch: any) => {
    dispatch({
      type: SET_ENTERPRISE_MEMBER_DRAWER_INFO,
      payload: info,
    });
  };
};

export const onGetShopCooperatedDetail = (code: string) => {
  return async (dispatch: any) => {
    try {
      const res = await API.get(
        API_ENDPOINTS.shops.get_cooperated_detail.replace('{code}', code),
      );
      return res?.data?.data;
    } catch (error) {
      return [];
    }
  };
};

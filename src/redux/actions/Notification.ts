import { API_ENDPOINTS } from 'services/apiUrl';
import API from 'api/Request';
import { SHOW_MESSAGE } from 'types/actions/Common.action';
import {
  GET_NOTIFY_GROUP_FAILED,
  GET_NOTIFY_GROUP_SUCCESS,
  RELOAD_NOTIFICATION,
  RESET_RELOAD_NOTIFICATION,
} from 'types/actions/Notification.action';
import { REQUEST_MUTED } from 'api/RequestEnum';
import { getBrowserFingerprint } from 'helpers/StringHelper';

export const onGetNotificationGroups = () => {
  return async (dispatch: any) => {
    try {
      const res = await API.get(
        API_ENDPOINTS.notifications.get_group_notifications,
      );
      dispatch({ type: GET_NOTIFY_GROUP_SUCCESS, payload: res?.data?.data });
      return res?.data?.data;
    } catch (error: any) {
      const toastProps = {
        type: 'error',
        message: 'Thông báo',
        description: error?.message || 'Lấy thông tin thất bại!',
      };
      dispatch({ type: SHOW_MESSAGE, payload: toastProps });
      dispatch({ type: GET_NOTIFY_GROUP_FAILED });
      return null;
    }
  };
};

export const onSearchNotificationByGroup = (payload: any) => {
  return async (dispatch: any) => {
    try {
      const reqParams = {
        page: payload.page ?? 1,
        pageSize: payload.pageSize ?? 10,
        group: payload.group ?? 0,
      };
      const res = await API.get(
        API_ENDPOINTS.notifications.search_notifications_by_group,
        {
          params: reqParams,
        },
      );
      return res?.data?.data;
    } catch (error: any) {
      const toastProps = {
        type: 'error',
        message: 'Thông báo',
        description: error?.message || 'Lấy thông tin thất bại!',
      };
      dispatch({ type: SHOW_MESSAGE, payload: toastProps });
      return null;
    }
  };
};

export const onGetNotificationDetail = (id: string) => {
  return async (dispatch: any) => {
    try {
      const res = await API.get(
        API_ENDPOINTS.notifications.get_notification_details.replace(
          '{id}',
          id,
        ),
      );
      return res;
    } catch (error: any) {
      const toastProps = {
        type: 'error',
        message: 'Thông báo',
        description: error?.message || 'Lấy thông tin thất bại!',
      };
      dispatch({ type: SHOW_MESSAGE, payload: toastProps });
      return null;
    }
  };
};

export const onReadOneNotification = (id: string) => {
  return async (dispatch: any) => {
    try {
      const config: any = {
        REQUEST_MUTED,
      };
      return await API.post(
        API_ENDPOINTS.notifications.read_a_notification.replace('{id}', id),
        null,
        config,
      );
    } catch (error: any) {
      const toastProps = {
        type: 'error',
        message: 'Thông báo',
        description: error?.message || 'Lấy thông tin thất bại!',
      };
      dispatch({ type: SHOW_MESSAGE, payload: toastProps });
      return false;
    }
  };
};

export const onReadAllNotification = () => {
  return async (dispatch: any) => {
    try {
      return await API.post(API_ENDPOINTS.notifications.read_all_notification);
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

export const onDeleteOneNotification = (id: string) => {
  return async (dispatch: any) => {
    try {
      return await API.delete(
        API_ENDPOINTS.notifications.delete_a_notification.replace('{id}', id),
      );
    } catch (error: any) {
      const toastProps = {
        type: 'error',
        message: 'Thông báo',
        description: error?.message || 'Xóa thất bại!',
      };
      dispatch({ type: SHOW_MESSAGE, payload: toastProps });
      return false;
    }
  };
};

export const onDeleteAllNotification = () => {
  return async (dispatch: any) => {
    try {
      const res = await API.delete(
        API_ENDPOINTS.notifications.delete_all_notification,
      );
      const toastProps = {
        type: 'success',
        message: 'Thông báo',
        description: res?.data?.message || 'Cập nhật thành công!',
      };
      dispatch({ type: SHOW_MESSAGE, payload: toastProps });
      return true;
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

export const onReloadNotification = () => {
  return async (dispatch: any) => {
    dispatch({ type: RELOAD_NOTIFICATION });
  };
};

export const onResetReloadNotification = () => {
  return async (dispatch: any) => {
    dispatch({ type: RESET_RELOAD_NOTIFICATION });
  };
};

export const onDeleteDevice = async (payload: {
  deviceToken: string;
  platform?: string;
}) => {
  try {
    const reqParams = {
      deviceToken: payload.deviceToken,
      platform: payload?.platform || 'web',
      deviceId: getBrowserFingerprint(),
    };
    const config = {
      REQUEST_MUTED: true,
    };
    await API.delete(API_ENDPOINTS.notifications.delete_device, {
      data: reqParams,
      ...config,
    });
    return true;
  } catch (error: any) {
    return false;
  }
};

export const onAddDevice = async (payload: {
  deviceToken: string;
  platform?: string;
}) => {
  try {
    if (!payload.deviceToken) {
      return false;
    }
    const reqParams = {
      deviceToken: payload.deviceToken,
      platform: payload?.platform || 'web',
      deviceId: getBrowserFingerprint(),
    };
    const config: any = {
      REQUEST_MUTED: true,
    };
    await API.post(API_ENDPOINTS.notifications.add_device, reqParams, {
      ...config,
    });
    return true;
  } catch (error: any) {
    return false;
  }
};

import API from 'api/Request';
import { API_ENDPOINTS } from 'services/apiUrl';
import { SHOW_MESSAGE } from 'types/actions/Common.action';

export const onUpdateSetting = (payload: any) => {
  return async (dispatch: any) => {
    try {
      const reqParams = {
        code: payload.code,
        taskSetting: payload.taskSetting,
        notificationSetting: payload.notificationSetting,
      };
      return await API.patch(API_ENDPOINTS.general.update_setting, reqParams);
    } catch (error: any) {
      return false;
    }
  };
};

export const onGetSetting = () => {
  return async (dispatch: any) => {
    try {
      const res: any = await API.get(API_ENDPOINTS.general.get_setting);
      return res?.data?.data;
    } catch (error: any) {
      return null;
    }
  };
};

export const onGetEmLoggedNotificationsSetting = () => {
  return async (dispatch: any) => {
    try {
      const res: any = await API.get(
        API_ENDPOINTS.settings.get_em_logged_notifications_setting,
      );
      return res?.data?.data;
    } catch (error: any) {
      return null;
    }
  };
};

export const onUpdateNotificationSetting = (payload: any) => {
  return async (dispatch: any) => {
    try {
      const reqParams = {
        systemNotificationSetting: {
          isEnable: payload?.notiIsEnable ? true : false,
          reminderStart: {
            code: payload?.notiReminderStart,
          },
          reminderEnd: {
            code: payload?.notiReminderEnd,
          },
        },
        emailNotificationSetting: {
          isEnable: payload?.emailIsEnable ? true : false,
          reminderStart: {
            code: payload?.emailReminderStart,
          },
          reminderEnd: {
            code: payload?.emailReminderEnd,
          },
        },
      };
      const res: any = await API.patch(
        API_ENDPOINTS.settings.update_notification_setting,
        reqParams,
      );
      const toastProps = {
        type: 'success',
        message: 'Thông báo',
        description: res?.data?.message || 'Cập nhật thành công!',
      };
      dispatch({ type: SHOW_MESSAGE, payload: toastProps });
      return res?.data?.data;
    } catch (error: any) {
      const toastProps = {
        type: 'error',
        message: 'Thông báo',
        description: error?.message || 'Cập nhật thất bại!',
      };
      dispatch({ type: SHOW_MESSAGE, payload: toastProps });
      return null;
    }
  };
};

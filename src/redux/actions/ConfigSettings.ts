import API from 'api/Request';
import { API_ENDPOINTS } from 'services/apiUrl';
import { SHOW_MESSAGE } from 'types/actions/Common.action';

export const onGetConfigSettings = async () => {
  try {
    const res = await API.get(
      API_ENDPOINTS.config_settings.get_config_settings,
    );
    return res?.data?.data;
  } catch (_error: any) {
    return false;
  }
};

export const onGetConfigDisplaySettings = () => {
  return async () => {
    try {
      const res = await API.get(
        API_ENDPOINTS.config_settings.get_config_settings,
      );
      return res?.data?.data;
    } catch (_error: any) {
      return false;
    }
  };
};

export const onSetConfigDisplaySettings = (code: string) => {
  return async () => {
    try {
      const reqParams = {
        code: code,
      };
      const res = await API.post(
        API_ENDPOINTS.config_settings.set_config_settings,
        reqParams,
      );
      return res?.data?.data;
    } catch (_error: any) {
      return false;
    }
  };
};

export const onCreateColor = (color: string) => {
  return async () => {
    try {
      const reqParams = {
        background: color,
      };
      const res = await API.post(
        API_ENDPOINTS.config_settings.create_color,
        reqParams,
      );
      return res?.status === 200;
    } catch (_error: any) {
      return false;
    }
  };
};

export const onUpdateCurrentColor = (code: string) => {
  return async (dispatch: any) => {
    try {
      const reqParams = {
        code: code,
      };
      const res = await API.patch(
        API_ENDPOINTS.config_settings.update_current_color,
        reqParams,
      );
      return res?.status === 200;
    } catch (_error: any) {
      return false;
    }
  };
};

export const onDeleteColor = (code: string) => {
  return async (dispatch: any) => {
    try {
      const res = await API.delete(
        API_ENDPOINTS.config_settings.delete_color.replace('{colorCode}', code),
      );
      return res?.status === 200;
    } catch (error: any) {
      const toastProps = {
        type: 'error',
        message: 'Thông báo',
        description: error?.message,
      };
      dispatch({ type: SHOW_MESSAGE, payload: toastProps });
      return false;
    }
  };
};

import { API_ENDPOINTS } from 'services/apiUrl';
import API from 'api/Request';
import { REQUEST_MUTED } from 'api/RequestEnum';

export const getImageQRCode = async (url) => {
  const resData = await API.get(url, { responseType: 'blob' });
  return resData;
};
export const onGenerateQRCode = (payload: any) => {
  return async (dispatch: any) => {
    try {
      const reqParams = {
        code: payload.code,
        type: payload.type,
      };
      const config: any = {
        REQUEST_MUTED,
      };
      const res: any = await API.post(
        API_ENDPOINTS.qrCode.generate,
        reqParams,
        config,
      );
      return res?.data?.data;
    } catch (error: any) {
      return null;
    }
  };
};

import { API_ENDPOINTS } from 'services/apiUrl';
import API from 'api/Request';
import { REQUEST_MUTED } from 'api/RequestEnum';

export const onUploadFile = (
  file: any,
  type: string,
  onProgress?: (percent: number) => void,
) => {
  return async (dispatch: any) => {
    try {
      let lastPercent = 0;
      const fmData = new FormData();
      const config = {
        headers: {
          'Content-Type': 'multipart/form-data',
          'Accept-Language': 'vi-VN,en;q=0.9',
        },
        REQUEST_MUTED,
        onUploadProgress: (event) => {
          const percent = Math.round((event.loaded * 100) / event.total);
          if (percent > lastPercent) {
            lastPercent = percent;
            onProgress?.(percent);
          }
        },
      };
      fmData.append('file', file);
      fmData.append('type', type);
      const res = await API.post(
        API_ENDPOINTS.common.upload_file,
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

export const onRemoveFile = async (id: string) => {
  try {
    const config: any = {
      REQUEST_MUTED,
    };
    return await API.delete(
      API_ENDPOINTS.common.delete_file.replace('{attachmentId}', id),
      config,
    );
  } catch (_error) {
    return false;
  }
};

import { API_ENDPOINTS } from 'services/apiUrl';
import API from 'api/Request';
import { SHOW_MESSAGE } from 'types/actions/Common.action';
import { AttachmentType } from 'shared/constants/AppVariables';
import { REQUEST_MUTED } from 'api/RequestEnum';
// export const onDownloadFile = async (fileId: string) => {
//   try {
//     const res = await API.get(
//       API_ENDPOINTS.files.download_file.replace('{fileId}', fileId),
//       {
//         responseType: 'blob',
//       },
//     );
//     return res;
//   } catch (error) {
// //     return false;
//   }
// };

export const onDownloadFile = (fileId: string) => {
  return async (dispatch: any) => {
    try {
      const res = await API.get(
        API_ENDPOINTS.files.download_file.replace('{fileId}', fileId),
        {
          responseType: 'blob',
        },
      );
      return res;
    } catch (error) {
      const toastProps = {
        type: 'error',
        message: 'Thông báo',
        description: error?.message ?? 'Tải xuống thất bại!',
      };
      dispatch({ type: SHOW_MESSAGE, payload: toastProps });
      return false;
    }
  };
};

export const onDownloadFormAttachment = async (fileId: string) => {
  try {
    const res = await API.get(
      API_ENDPOINTS.files.download_form_attachment.replace('{fileId}', fileId),
      {
        responseType: 'blob',
      },
    );
    return res;
  } catch (_error) {
    return false;
  }
};

export const onDownloadCustomerFormAttachment = async () => {
  try {
    const res = await API.get(
      API_ENDPOINTS.files.download_customer_form_attachment,
      {
        responseType: 'blob',
      },
    );
    return res;
  } catch (_error) {
    return false;
  }
};

export const onUploadAttachmentBase64 = async (
  file: string,
  type: AttachmentType,
) => {
  try {
    const params = {
      file: file,
      type: type,
    };
    const config: any = {
      REQUEST_MUTED,
    };
    const res = await API.post(
      API_ENDPOINTS.files.upload_base64,
      params,
      config,
    );
    return res?.data?.data;
  } catch (_error) {
    return false;
  }
};

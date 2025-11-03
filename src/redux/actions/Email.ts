import API from 'api/Request';
import { REQUEST_MUTED } from 'api/RequestEnum';
import { API_ENDPOINTS } from 'services/apiUrl';
export const onRequestVerifyEmployeeEmail = async (token: string) => {
  try {
    const reqParams = {
      token: token,
    };
    const config: any = {
      REQUEST_MUTED,
    };
    const res = await API.post(
      API_ENDPOINTS.email.verify_email,
      reqParams,
      config,
    );
    return res;
  } catch (error: any) {
    return false;
  }
};

export const onVerifyEmail = async () => {
  try {
    const res: any = await API.post(
      API_ENDPOINTS.email.request_verify_email_employee,
    );
    return res?.status === 200;
  } catch (error: any) {
    return false;
  }
};

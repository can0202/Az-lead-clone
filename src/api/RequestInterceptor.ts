import axios, {
  AxiosRequestConfig,
  AxiosResponse,
  CancelTokenSource,
} from 'axios';
import React, { useEffect, useState } from 'react';
import { useDispatch, useStore } from 'react-redux';

import { CLEAN_STATE, CLEAN_XCRM_STATE } from 'types/actions/Auth.actions';
import { SHOW_MESSAGE } from 'types/actions/Common.action';
import { encryptAES } from 'utils/Package';

import { axiosInstance } from './Request';

const cancelTokens: { [k: string]: CancelTokenSource | null } = {};
let cancelTokensIndex = 'DEFAULT';
let errorHandled = false; // Biến kiểm soát lỗi

// Class quản lý CancelToken
export class AxiosRequestCancelToken {
  static cancel(key: string = 'DEFAULT') {
    cancelTokens?.[key]?.cancel();
  }

  static setIndex(key: string = 'DEFAULT') {
    cancelTokensIndex = key;
  }

  static getToken() {
    if (!cancelTokens[cancelTokensIndex]) this.generate(cancelTokensIndex);
    return cancelTokens?.[cancelTokensIndex]?.token;
  }

  static generate(key: string = 'DEFAULT') {
    const source = axios.CancelToken.source();
    cancelTokens[key || 'DEFAULT'] = source;
    this.setIndex(key);
  }
}

const useRequestInterceptor = () => {
  const store = useStore();
  const dispatch = useDispatch();
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const apiRequestInterceptor: any = (config: AxiosRequestConfig) => {
      const { accessToken, shopCode, xcrmtoken, crmtokenId } =
        store.getState().auth;
      const time = new Date().getTime();
      const plainText = {
        crmtokenId,
        accessTimeOut: time,
      };
      const requestCrmToken = encryptAES(JSON.stringify(plainText));

      if (accessToken) {
        config.headers['Authorization'] = `Bearer ${accessToken}`;
      }
      const draftShopCode = config?.headers?.['draftShopCode'];
      config.headers['Shop'] = draftShopCode ?? `${shopCode ?? ''}`;
      config.headers['X-CRM-Token'] = `${xcrmtoken ?? ''}`;
      config.headers['Request-CRM-Token'] = `${requestCrmToken ?? ''}`;
      config.cancelToken = AxiosRequestCancelToken.getToken();
      AxiosRequestCancelToken.setIndex();

      return config;
    };

    const apiSuccessResponseInterceptor = (
      response: AxiosResponse,
    ): AxiosResponse['data'] => {
      const method = response?.config?.method;
      const description = response?.data?.message;
      const { REQUEST_MUTED } = response.config as any;
      if (description && method !== 'get' && !REQUEST_MUTED) {
        dispatch({
          type: SHOW_MESSAGE,
          payload: {
            type: 'success',
            message: 'Thông báo',
            description: description,
          },
        });
      }

      return response;
    };

    const apiFailureResponseInterceptor = async (error: any) => {
      if (errorHandled) return Promise.reject(error); // Nếu đã có lỗi trước đó, không xử lý tiếp

      const { response = {} } = error;
      const { data, status } = response;
      const originalRequest = error.config;
      const { REQUEST_MUTED } = response.config as any;
      const message = data?.error || data?.message || error?.message || '';

      const handleError = (
        status: number,
        message: string,
        originalRequest: any,
      ) => {
        const showErrorMessage = (description: string) => {
          if (REQUEST_MUTED) return;
          if (!errorHandled) {
            errorHandled = true; // Đánh dấu đã xử lý lỗi để không bắn lỗi tiếp theo
            setTimeout(() => {
              errorHandled = false; // Reset sau 5 giây
            }, 5000);

            dispatch({
              type: SHOW_MESSAGE,
              payload: {
                type: 'error',
                message: 'Thông báo',
                description,
              },
            });
          }
        };

        switch (status) {
          case 401:
            if (!originalRequest._retry) {
              dispatch({ type: CLEAN_STATE });
            }
            break;

          case 503:
            if (!originalRequest._retry) {
              showErrorMessage(
                'Có lỗi xảy ra trong quá trình xử lý. Vui lòng thử lại sau!',
              );
            }
            break;

          case 502:
            showErrorMessage('Lỗi kết nối đến máy chủ. Vui lòng thử lại sau.');
            return Promise.reject({ ...error, message });

          case 403:
            dispatch({ type: CLEAN_XCRM_STATE });
            showErrorMessage(message);
            break;

          default:
            if (message === 'Network Error') {
              showErrorMessage('Không có kết nối mạng!');
              return Promise.reject({
                ...error,
                message: 'Không có kết nối mạng!',
              });
            }
            showErrorMessage(message);
            return Promise.reject({ ...error, message });
        }
      };

      return handleError(status, message, originalRequest);
    };

    const reqInterceptor = axiosInstance.interceptors.request.use(
      apiRequestInterceptor,
    );
    const resInterceptor = axiosInstance.interceptors.response.use(
      apiSuccessResponseInterceptor,
      apiFailureResponseInterceptor,
    );

    setReady(true);

    return () => {
      axiosInstance.interceptors.request.eject(reqInterceptor);
      axiosInstance.interceptors.response.eject(resInterceptor);
    };
  }, []);

  return ready;
};

const RequestInterceptor = ({ children }: React.PropsWithChildren<any>) => {
  const initialized = useRequestInterceptor();
  if (initialized) return children;
  return null;
};

export { useRequestInterceptor, RequestInterceptor };

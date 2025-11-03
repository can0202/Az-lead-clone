import API from 'api/Request';
import { API_ENDPOINTS } from 'services/apiUrl';
import { SHOW_MESSAGE } from 'types/actions/Common.action';

export const onGetForms = (payload: any) => {
  return async (dispatch: any) => {
    try {
      const status = payload.status ? payload.status : [];
      const reqParams = {
        page: payload.page ?? 1,
        pageSize: payload.pageSize ?? 10,
        searchText: payload.searchText ?? '',
        usedStatus: Array.from(status)?.includes('') ? '' : status.toString(),
        isLoadMore: payload.isLoadMore ? true : false,
        isAlphabet: payload.isAlphabet ? true : false,
      };
      const res = await API.get(API_ENDPOINTS.form.search, {
        params: reqParams,
      });
      return res?.data?.data;
    } catch (error: any) {
      return false;
    }
  };
};

export const onCreateForm = (payload: any) => {
  return async (dispatch: any) => {
    try {
      const reqParams = {
        name: payload.name,
        description: payload.description,
        configProperties: payload.configProperties,
      };
      return await API.post(API_ENDPOINTS.form.create, reqParams);
    } catch (error: any) {
      return false;
    }
  };
};

export const onUpdateForm = (payload: any) => {
  return async (dispatch: any) => {
    try {
      const reqParams = {
        code: payload.code,
        name: payload.name,
        description: payload.description,
        configProperties: payload.configProperties,
      };
      return await API.patch(API_ENDPOINTS.form.update, reqParams);
    } catch (error: any) {
      return false;
    }
  };
};

export const onGetFormDetail = (
  formCode: string,
  forArea: boolean = false,
  isDynamicSearch: boolean = false,
) => {
  return async (dispatch: any) => {
    try {
      if (!formCode) return null;
      const reqParams = {
        'f-a': forArea,
        isDynamicSearch: isDynamicSearch,
      };
      const res = await API.get(
        API_ENDPOINTS.form.get_form_detail.replace('{formCode}', formCode),
        {
          params: reqParams,
        },
      );
      return res?.data?.data;
    } catch (_error) {
      return null;
    }
  };
};

export const onDeleteForm = (formCode: string) => {
  return async (dispatch: any) => {
    try {
      const res = await API.delete(
        API_ENDPOINTS.form.delete.replace('{formCode}', formCode),
      );
      const toastProps = {
        type: 'success',
        message: 'Thông báo',
        description: res?.data?.message ?? 'Xóa Biểu mẫu thành công!',
      };
      dispatch({ type: SHOW_MESSAGE, payload: toastProps });
      return true;
    } catch (error: any) {
      const toastProps = {
        type: 'error',
        message: 'Thông báo',
        description: error?.message ?? 'Xóa Biểu mẫu thất bại!',
      };
      dispatch({ type: SHOW_MESSAGE, payload: toastProps });
      return false;
    }
  };
};

export const onExportFormByFormCode = async (formCode: string) => {
  try {
    const res = await API.get(
      API_ENDPOINTS.form.export_form_by_form_code.replace(
        '{formCode}',
        formCode,
      ),
      {
        responseType: 'blob',
      },
    );
    return res;
  } catch (_error) {
    return false;
  }
};

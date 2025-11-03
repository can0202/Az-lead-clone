import { API_ENDPOINTS } from 'services/apiUrl';
import API from 'api/Request';

export const onGetPositions = (payload: any) => {
  return async (dispatch: any) => {
    try {
      const usedStatus = payload.usedStatus ? payload.usedStatus : [];
      const reqParams = {
        page: payload.page,
        pageSize: payload.pageSize,
        searchText: payload.searchText,
        usedStatus: Array.from(usedStatus)?.includes('')
          ? ''
          : usedStatus.toString(),
        isAlphabet: payload.isAlphabet ? true : false,
        isDisplayUsedStatus: payload.isDisplayUsedStatus ? true : false,
      };
      const res = await API.get(API_ENDPOINTS.position.search, {
        params: reqParams,
      });
      return res?.data?.data;
    } catch (_error) {
      return null;
    }
  };
};

export const onGetPositionDetail = async (code: string) => {
  try {
    const res = await API.get(API_ENDPOINTS.position.get_detail(code));
    return res?.data?.data;
  } catch (_error) {
    return null;
  }
};

export const onCreatePosition = async (payload: any) => {
  try {
    const reqParams = {
      name: payload.name,
      description: payload.description,
      roles: payload.roles,
    };
    const res = await API.post(API_ENDPOINTS.position.create, reqParams);
    return res?.data?.data;
  } catch (_error) {
    return null;
  }
};

export const onUpdatePosition = async (payload: any) => {
  try {
    const reqParams = {
      code: payload.code,
      name: payload.name,
      description: payload.description,
      roles: payload.roles,
    };
    const res = await API.patch(API_ENDPOINTS.position.create, reqParams);
    return res?.data?.data;
  } catch (_error) {
    return null;
  }
};

export const onDeletePosition = async (code: string) => {
  try {
    const res = await API.delete(API_ENDPOINTS.position.delete(code));
    return res?.data?.data;
  } catch (_error) {
    return null;
  }
};

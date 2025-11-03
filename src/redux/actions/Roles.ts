import { API_ENDPOINTS } from 'services/apiUrl';
import API from 'api/Request';
import {
  GET_ROLES_PERMISSION_FAILED,
  GET_ROLES_PERMISSION_SUCCESS,
} from 'types/actions/Auth.actions';

export const onGetRoles = (payload: any) => {
  return async (dispatch: any) => {
    try {
      const status = payload.status ? payload.status : [];
      const reqParams = {
        page: payload.page,
        pageSize: payload.pageSize,
        searchText: payload.searchText,
        usedStatus: Array.from(status)?.includes('') ? '' : status.toString(),
        isLoadMore: payload.isLoadMore ? true : false,
        isAlphabet: payload.isAlphabet ? true : false,
        isDisplayUsedStatus: payload.isDisplayUsedStatus ? true : false,
      };
      const res = await API.get(API_ENDPOINTS.roles.search, {
        params: reqParams,
      });
      return res?.data?.data;
    } catch (_error) {
      return null;
    }
  };
};

export const onGetRolesPermission = () => {
  return async (dispatch: any) => {
    try {
      const res = await API.get(API_ENDPOINTS.roles.get_permissions);
      const data = res?.data?.data;
      const menuPermissions = data?.menuPermissions;
      dispatch({
        type: GET_ROLES_PERMISSION_SUCCESS,
        payload: { menuPermissions },
      });
      return res?.data?.data;
    } catch (error) {
      dispatch({
        type: GET_ROLES_PERMISSION_FAILED,
      });
      return null;
    }
  };
};

export const onCreateRole = (payload: any) => {
  return async (dispatch: any) => {
    try {
      const reqParams = {
        name: payload.name,
        description: payload.description,
      };
      return await API.post(API_ENDPOINTS.roles.create, reqParams);
    } catch (error: any) {
      return false;
    }
  };
};

export const onUpdateRole = (payload: any) => {
  return async (dispatch: any) => {
    try {
      const reqParams = {
        code: payload.code,
        name: payload.name,
        description: payload.description,
      };
      await API.patch(API_ENDPOINTS.roles.create, reqParams);
      return true;
    } catch (error: any) {
      return false;
    }
  };
};

export const onDeleteRole = (roleCode: string) => {
  return async (dispatch: any) => {
    try {
      await API.delete(
        API_ENDPOINTS.roles.delete.replace('{roleCode}', roleCode),
      );
      return true;
    } catch (error: any) {
      return false;
    }
  };
};

export const onGetPermissionsDetailByCode = (
  roleCode: string,
  funcCode: string,
) => {
  return async (dispatch: any) => {
    try {
      const res = await API.get(
        API_ENDPOINTS.roles.permission_detail
          .replace('{roleCode}', roleCode)
          .replace('{funcCode}', funcCode),
      );
      return res?.data?.data;
    } catch (_error) {
      return null;
    }
  };
};

export const onGetFunctionByCode = (payload: any) => {
  return async (dispatch: any) => {
    try {
      const status = payload.status ? payload.status : [];
      const reqParams = {
        page: payload.page,
        pageSize: payload.pageSize,
        searchText: payload.searchText,
        usedStatus: Array.from(status)?.includes('') ? '' : status.toString(),
        isLoadMore: payload.isLoadMore ? true : false,
      };
      const res = await API.get(API_ENDPOINTS.roles.get_function_by_code, {
        params: reqParams,
      });
      return res?.data?.data;
    } catch (_error) {
      return null;
    }
  };
};

export const onUpdateRolePermissions = (payload: any) => {
  return async (dispatch: any) => {
    try {
      const reqParams = {
        role: payload.role,
        permissions: payload.permissions,
      };
      await API.patch(API_ENDPOINTS.roles.update_role_permissions, reqParams);
      return true;
    } catch (error: any) {
      return false;
    }
  };
};

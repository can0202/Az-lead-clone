import API from 'api/Request';
import { API_ENDPOINTS } from 'services/apiUrl';
import { SHOW_MESSAGE } from 'types/actions/Common.action';
export const onGetDepartments = (payload: any) => {
  return async (dispatch: any) => {
    try {
      const reqParams = {
        page: payload.page ?? 1,
        pageSize: payload.pageSize ?? 10,
        searchText: payload.searchText ?? '',
        isLoadMore: payload.isLoadMore ?? false,
        isAlphabet: payload.isAlphabet ? true : false,
      };
      const res = await API.get(API_ENDPOINTS.departments.search, {
        params: reqParams,
      });
      return res?.data?.data;
    } catch (error: any) {
      return false;
    }
  };
};

export const onGetEmployeeAvailableToAddDepartment = (payload: any) => {
  return async (dispatch: any) => {
    const status = payload.status ? payload.status : [];
    const departments = payload.departments ? payload.departments : [];
    try {
      const reqParams = {
        page: payload.page,
        pageSize: payload.pageSize ?? 10,
        searchText: payload.searchText,
        status: Array.from(status)?.includes('') ? '' : status.toString(),
        departments: Array.from(departments)?.includes('')
          ? ''
          : departments.toString(),
        isLoadMore: payload.isLoadMore ? true : false,
        isAlphabet: payload.isAlphabet ? true : false,
      };
      const res = await API.get(
        API_ENDPOINTS.departments.search_available_employees,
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

export const onGetDepartmentDetail = (code: any) => {
  return async (dispatch: any) => {
    try {
      const res = await API.get(
        API_ENDPOINTS.departments.get_details.replace('{departmentCode}', code),
      );
      return res?.data?.data;
    } catch (error: any) {
      return false;
    }
  };
};

export const onCreateDepartment = (payload: any) => {
  return async (dispatch: any) => {
    try {
      const employee = payload.employee
        ? {
            code: payload.employee,
          }
        : null;
      const position = payload.position
        ? {
            code: payload.position,
          }
        : null;
      const reqParams = {
        name: payload.name,
        description: payload.description,
        managerWorkSpace:
          employee && position
            ? {
                employee: employee,
                position: position,
              }
            : null,
      };
      return await API.post(API_ENDPOINTS.departments.create, reqParams);
    } catch (error: any) {
      const toastProps = {
        type: 'error',
        message: 'Thông báo',
        description: error?.message || 'Tạo phòng ban thất bại!',
      };
      dispatch({ type: SHOW_MESSAGE, payload: toastProps });
      return false;
    }
  };
};

export const onUpdateDepartment = (payload: any) => {
  return async (dispatch: any) => {
    try {
      const employee = payload.employee
        ? {
            code: payload.employee,
          }
        : null;
      const position = payload.position
        ? {
            code: payload.position,
          }
        : null;
      const reqParams = {
        code: payload.code,
        name: payload.name,
        description: payload.description,
        managerWorkSpace:
          employee && position
            ? {
                employee: employee,
                position: position,
              }
            : null,
      };
      return await API.patch(API_ENDPOINTS.departments.update, reqParams);
    } catch (error: any) {
      const toastProps = {
        type: 'error',
        message: 'Thông báo',
        description: error?.message || 'Chỉnh sửa phòng ban thất bại!',
      };
      dispatch({ type: SHOW_MESSAGE, payload: toastProps });
      return false;
    }
  };
};

export const onDeleteDepartment = (code: string) => {
  return async (dispatch: any) => {
    try {
      return await API.delete(
        API_ENDPOINTS.departments.delete.replace('{departmentCode}', code),
      );
    } catch (error: any) {
      const toastProps = {
        type: 'error',
        message: 'Thông báo',
        description: error?.message ?? 'Xóa phòng ban thất bại!',
      };
      dispatch({ type: SHOW_MESSAGE, payload: toastProps });
      return false;
    }
  };
};

export const onAddEmployeeToDepartment = (payload: any) => {
  return async (dispatch: any) => {
    try {
      const reqParams = {
        departmentCode: payload.departmentCode,
        employeeWorkSpaces: payload?.employeeWorkSpaces,
      };
      return await API.post(API_ENDPOINTS.departments.add_employees, reqParams);
    } catch (error: any) {
      const toastProps = {
        type: 'error',
        message: 'Thông báo',
        description: error?.message || 'Thêm nhân viên vào phòng ban thất bại!',
      };
      dispatch({ type: SHOW_MESSAGE, payload: toastProps });
      return false;
    }
  };
};

export const onDeleteEmployeeFromDepartment = (payload: any) => {
  return async (dispatch: any) => {
    try {
      const reqParams = {
        departmentCode: payload.departmentCode,
        employeeCode: payload?.employeeCode,
      };
      return await API.delete(API_ENDPOINTS.departments.remove_employees, {
        params: reqParams,
      });
    } catch (error: any) {
      const toastProps = {
        type: 'error',
        message: ' thông báo',
        description: error?.message || 'Xóa nhân viên từ phòng ban thất bại!',
      };
      dispatch({ type: SHOW_MESSAGE, payload: toastProps });
      return false;
    }
  };
};

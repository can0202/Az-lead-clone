import { API_ENDPOINTS } from 'services/apiUrl';
import API from 'api/Request';
import { SHOW_MESSAGE } from 'types/actions/Common.action';
import { dateTimeFormat } from 'shared/constants/AppConst';
import { LeftDepartment } from 'types/models/Employee';
import { REQUEST_MUTED } from 'api/RequestEnum';

export const onGetEmployeeStatus = (employeeCode: any) => {
  return async (dispatch: any) => {
    try {
      const res = await API.get(
        API_ENDPOINTS.employees.get_status.replace(
          '{employeeCode}',
          employeeCode,
        ),
      );
      return res?.data?.data;
    } catch (_error) {
      return null;
    }
  };
};
export const onGetEmployees = (payload: any) => {
  return async (dispatch: any) => {
    const status = payload.status ? payload.status : [];
    const positions = payload.positions ? payload.positions : [];
    const departments = payload.departments ? payload.departments : [];
    const leftDepartment: Array<LeftDepartment | string> =
      payload.leftDepartment ? payload.leftDepartment : [];
    try {
      const reqParams = {
        page: payload.page,
        pageSize: payload.pageSize ?? 10,
        searchText: payload.searchText,
        status: Array.from(status)?.includes('') ? '' : status.toString(),
        positions: Array.from(positions)?.includes('')
          ? ''
          : positions.toString(),
        departments: Array.from(departments)?.includes('')
          ? ''
          : departments.toString(),
        leftDepartment: Array.from(leftDepartment)?.includes('')
          ? ''
          : leftDepartment.toString(),
        isLoadMore: !!payload.isLoadMore,
        isAlphabet: !!payload.isAlphabet,
        viewMode: !!payload.viewMode,
        isDepartment: !!payload.isDepartment,
      };
      const res = await API.get(API_ENDPOINTS.employees.search, {
        params: reqParams,
      });
      return res?.data?.data;
    } catch (_error) {
      return null;
    }
  };
};

export const onGetEmployeesStatusByConfig = (p) => {
  return async (dispatch: any) => {
    try {
      const res = await API.get(API_ENDPOINTS.employees.search);
      return res?.data?.data;
    } catch (_error) {
      return null;
    }
  };
};

export const onGetEmployeesOnWorkStatus = () => {
  return async (dispatch: any) => {
    try {
      const res = await API.get(
        API_ENDPOINTS.employees.search_status_by_config,
      );
      return res?.data?.data;
    } catch (_error) {
      return null;
    }
  };
};

export const onSearchEmployeesDetail = (payload: any) => {
  return async (dispatch: any) => {
    const status = payload.status ? payload.status : [];
    const positions = payload.positions ? payload.positions : [];
    const departments = payload.departments ? payload.departments : [];
    const projectCode = payload.projectCode ? payload.projectCode : [];
    const taskEmployeeType = payload.taskEmployeeType
      ? payload.taskEmployeeType
      : [];
    const leftDepartment: Array<LeftDepartment | string> =
      payload.leftDepartment ? payload.leftDepartment : [];

    try {
      const reqParams = {
        page: payload.page,
        pageSize: payload.pageSize ?? 10,
        searchText: payload.searchText,
        status: Array.from(status)?.includes('') ? '' : status.toString(),
        positions: Array.from(positions)?.includes('')
          ? ''
          : positions.toString(),
        departments: Array.from(departments)?.includes('')
          ? ''
          : departments.toString(),
        projectCode: Array.from(projectCode)?.includes('')
          ? ''
          : projectCode.toString(),
        // taskEmployeeType:
        // 1: reporters
        // 2: assignees
        taskEmployeeType: Array.from(taskEmployeeType)?.includes('')
          ? ''
          : taskEmployeeType.toString(),
        leftDepartment: Array.from(leftDepartment)?.includes('')
          ? ''
          : leftDepartment.toString(),
        isLoadMore: !!payload.isLoadMore,
        isAlphabet: !!payload.isAlphabet,
        viewMode: !!payload.viewMode,
        includeNoneItem: !!payload.includeNoneItem,
        isHasPermissionApproval: !!payload.isHasPermissionApproval,
      };
      const res = await API.get(API_ENDPOINTS.employees.search_detail, {
        params: reqParams,
      });
      return res?.data?.data;
    } catch (error) {
      return null;
    }
  };
};

export const onUpdateStatusEmployees = (payload: any) => {
  return async (dispatch: any) => {
    const status = payload.status ? payload.status : [];
    const code = payload.code ? payload.code : null;
    try {
      const reqParams = {
        status: status,
        code: code.toString(),
      };
      const res = await API.patch(
        API_ENDPOINTS.employees.update_status,
        reqParams,
      );
      return res?.data?.data;
    } catch (error) {
      const toastProps = {
        type: 'error',
        message: 'Thông báo',
        description: 'Cập nhật trạng thái nhân viên thất bại!',
      };
      dispatch({ type: SHOW_MESSAGE, payload: toastProps });
      return null;
    }
  };
};

export const onCancelInvitationEmployee = (payload: any) => {
  return async (dispatch: any) => {
    try {
      const reqParams = {
        code: payload ? payload : '',
      };
      return await API.post(API_ENDPOINTS.employees.cancel_invite, reqParams);
    } catch (error: any) {
      const toastProps = {
        type: 'error',
        message: 'Thông báo',
        description: error?.message || 'Xóa lời mời thất bại!',
      };
      dispatch({ type: SHOW_MESSAGE, payload: toastProps });
      return false;
    }
  };
};

export const onUpdateEmployee = (payload: any) => {
  return async (dispatch: any) => {
    try {
      const reqParams = {
        code: payload.code ? payload.code : null,
        name: payload.name ? payload.name : null,
        email: payload.email ? payload.email : null,
        gender: payload.gender
          ? {
              code: payload.gender,
            }
          : null,
        birthday: payload.birthday
          ? payload?.birthday.format(dateTimeFormat[0])
          : null,
        province: payload.province
          ? {
              code: payload.province,
            }
          : null,
        district: payload.district
          ? {
              code: payload.district,
            }
          : null,
        wards: payload.wards
          ? {
              code: payload.wards,
            }
          : null,
        street: payload.street,
        labourContract: payload.labourContract
          ? {
              code: payload.labourContract,
            }
          : null,
        phone: payload.phone || null,
        workSpaces: payload.workSpaces,
        fileAttachments: payload?.fileAttachments,
      };
      return await API.patch(API_ENDPOINTS.employees.update, reqParams);
    } catch (error: any) {
      const toastProps = {
        type: 'error',
        message: 'Thông báo',
        description: error?.message || 'Cập nhật thông tin nhân viên thất bại!',
      };
      dispatch({ type: SHOW_MESSAGE, payload: toastProps });
      return false;
    }
  };
};

export const onGetEmployeeDetail = (employeeCode: string) => {
  return async (dispatch: any) => {
    try {
      const res = await API.get(
        API_ENDPOINTS.employees.get_details.replace(
          '{employeeCode}',
          employeeCode,
        ),
      );
      return res?.data?.data;
    } catch (error: any) {
      const toastProps = {
        type: 'error',
        message: 'Thông báo',
        description: error?.message || 'Lấy thông tin nhân viên thất bại!',
      };
      dispatch({ type: SHOW_MESSAGE, payload: toastProps });
      return null;
    }
  };
};

export const onGetUserCMSByUsername = (userName: string) => {
  return async (dispatch: any) => {
    try {
      const res = await API.get(API_ENDPOINTS.employees.get_user, {
        params: { userName: userName },
      });
      return res?.data?.data;
    } catch (_error) {
      return null;
    }
  };
};

export const onInviteUser = (authUserId: string, positionCode: string) => {
  return async (dispatch: any) => {
    try {
      const reqParams = {
        authUserId: authUserId,
        positionCode: positionCode,
      };
      return await API.post(API_ENDPOINTS.employees.invite_user, reqParams);
    } catch (error: any) {
      const toastProps = {
        type: 'error',
        message: 'Thông tin',
        description: error?.message || 'Bạn đã thêm mới nhân sự thất bại!',
      };
      dispatch({ type: SHOW_MESSAGE, payload: toastProps });
      return false;
    }
  };
};

export const onGetEmployeesLogs = (payload: any) => {
  return async (dispatch: any) => {
    try {
      const reqParams = {
        page: payload.page ?? 1,
        pageSize: payload.pageSize ?? 10,
        employeeCode: payload?.employeeCode,
        types: payload.types ? payload.types.toString() : null,
        fromDate: payload?.fromDate ?? '',
        toDate: payload?.toDate ?? '',
      };
      const res = await API.get(API_ENDPOINTS.employees.get_logs, {
        params: reqParams,
      });
      return res?.data?.data;
    } catch (error: any) {
      const toastProps = {
        type: 'error',
        message: 'Thông báo',
        description: error?.message || 'Lấy thông tin thất bại!',
      };
      dispatch({ type: SHOW_MESSAGE, payload: toastProps });
      return null;
    }
  };
};

export const onUpdateEmail = (email: string) => {
  return async (dispatch: any) => {
    try {
      const reqParams = {
        email: email,
      };
      const res = await API.patch(
        API_ENDPOINTS.employees.update_email,
        reqParams,
      );
      return res?.status == 200;
    } catch (error) {
      const toastProps = {
        type: 'error',
        message: 'Thông báo',
        description: error?.message || 'Cập nhật email thất bại!',
      };
      dispatch({ type: SHOW_MESSAGE, payload: toastProps });
      return false;
    }
  };
};

export const onUpdateMyAvatar = (file: any) => {
  return async (dispatch: any) => {
    try {
      const fmData = new FormData();
      const config = {
        headers: {
          'Content-Type': 'multipart/form-data',
          'Accept-Language': 'vi-VN,en;q=0.9',
        },
        REQUEST_MUTED,
      };
      fmData.append('upload', file);
      const res: any = await API.patch(
        API_ENDPOINTS.employees.update_my_avatar,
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

export const onUpdateAvatarUser = (file: any) => {
  return async (dispatch: any) => {
    try {
      const fmData = new FormData();
      const config = {
        headers: {
          'Content-Type': 'multipart/form-data',
          'Accept-Language': 'vi-VN,en;q=0.9',
        },
        REQUEST_MUTED,
      };
      fmData.append('upload', file);
      const res: any = await API.patch(
        API_ENDPOINTS.user.update_avatar_user,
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

export const onDeleteAvatarUser = () => {
  return async (dispatch: any) => {
    try {
      const fmData = new FormData();
      const config = {
        headers: {
          'Content-Type': 'multipart/form-data',
          'Accept-Language': 'vi-VN,en;q=0.9',
        },
        REQUEST_MUTED,
      };
      //fmData.append('upload', file);
      const res: any = await API.patch(
        API_ENDPOINTS.user.update_avatar_user,
        fmData,
        config,
      );
      return res?.data;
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

export const onApproveEmployeesVerification = (payload: any) => {
  return async (dispatch: any) => {
    try {
      const reqParams = {
        code: payload.code,
        status: payload.status,
        reason: payload.reason,
      };
      const res = await API.post(
        API_ENDPOINTS.employees.verification_approval,
        reqParams,
      );
      return res?.data?.data;
    } catch (error) {
      const toastProps = {
        type: 'error',
        message: 'Thông báo',
        description: error?.message || 'Cập nhật thất bại!',
      };
      dispatch({ type: SHOW_MESSAGE, payload: toastProps });
      return null;
    }
  };
};

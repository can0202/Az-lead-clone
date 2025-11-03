import { API_ENDPOINTS } from 'services/apiUrl';
import API from 'api/Request';
import { SHOW_MESSAGE } from 'types/actions/Common.action';

export const onSearchWorkflow = (payload?: any) => {
  return async (dispatch: any) => {
    try {
      const status = payload.status ? payload.status : [];
      const reqParams = {
        page: payload.page,
        pageSize: payload.pageSize,
        searchText: payload.searchText,
        usedStatus: Array.from(status)?.includes('') ? '' : status.toString(),
        // projectCode: payload.projectCode,
        isLoadMore: payload.isLoadMore ? true : false,
      };
      if (payload.projectCode) {
        (reqParams as any).projectCode = payload.projectCode;
      }
      const res = await API.get(API_ENDPOINTS.workflow.search, {
        params: reqParams,
      });
      return res?.data?.data;
    } catch (_error) {
      return false;
    }
  };
};
export const onSearchWorkflowDetail = (payload?: any) => {
  return async (dispatch: any) => {
    try {
      const projectCode = payload.projectCode;
      if (!projectCode) return;
      const reqParams = {
        page: payload.page ?? 1,
        pageSize: payload.pageSize ?? 20,
        searchText: payload.searchText,
        projectCode: payload.projectCode,
        isLoadMore: !!payload.isLoadMore,
        viewMode: !!payload.viewMode,
      };
      const res = await API.get(API_ENDPOINTS.workflow.search_detail, {
        params: reqParams,
      });
      return res?.data?.data;
    } catch (_error) {
      return false;
    }
  };
};

export const onGetWorkflowDetail = (workflowCode: string) => {
  return async (dispatch: any) => {
    try {
      const res = await API.get(
        API_ENDPOINTS.workflow.detail.replace('{workflowCode}', workflowCode),
      );
      return res?.data?.data;
    } catch (_error) {
      return null;
    }
  };
};

export const onCreateWorkflow = (payload: any) => {
  return async (dispatch: any) => {
    try {
      const workflows: object = payload.workflowDetails || {};
      const workflowDetails: Array<any> = [];
      for (const [key, value] of Object.entries(workflows)) {
        workflowDetails.push({
          name: value?.name,
          color: value?.color || '#000000',
        });
      }
      const reqParams = {
        name: payload.name ?? '',
        description: payload.description,
        workflowDetails: workflowDetails,
      };
      return await API.post(API_ENDPOINTS.workflow.create, reqParams);
    } catch (error: any) {
      dispatch({
        type: SHOW_MESSAGE,
        payload: {
          type: 'error',
          message: 'Thông báo',
          description: error?.message
            ? error?.message
            : 'Thêm công việc thất bại!',
        },
      });
      return false;
    }
  };
};

export const onUpdateWorkflow = (payload: any) => {
  return async (dispatch: any) => {
    try {
      const workflows: object = payload.updateWorkflowDetails || {};
      const updateWorkflowDetails: Array<any> = [];
      for (const [key, value] of Object.entries(workflows)) {
        updateWorkflowDetails?.push({
          code: value?.code,
          name: value?.name,
          color: value?.color || '#000000',
        });
      }
      const reqParams = {
        code: payload.code ?? '',
        name: payload.name ?? '',
        description: payload.description,
        updateWorkflowDetails: updateWorkflowDetails,
      };
      const res = await API.patch(API_ENDPOINTS.workflow.update, reqParams);
      dispatch({
        type: SHOW_MESSAGE,
        payload: {
          type: 'success',
          message: 'Thông báo',
          description: res?.data?.message || 'Cập nhật công việc thành công!',
        },
      });
      return true;
    } catch (error: any) {
      dispatch({
        type: SHOW_MESSAGE,
        payload: {
          type: 'error',
          message: 'Thông báo',
          description: error?.message
            ? error?.message
            : 'Cập nhật công việc thất bại!',
        },
      });
      return false;
    }
  };
};

export const onDeleteWorkflow = (workflowCode: string) => {
  return async (dispatch: any) => {
    try {
      const res: any = await API.delete(
        API_ENDPOINTS.workflow.delete.replace('{workflowCode}', workflowCode),
      );
      const toastProps = {
        type: 'success',
        message: 'Thông báo',
        description: res?.data?.message ?? 'Xóa công việc thành công!',
      };
      dispatch({ type: SHOW_MESSAGE, payload: toastProps });
      return true;
    } catch (error: any) {
      const toastProps = {
        type: 'error',
        message: 'Thông báo',
        description: error?.message ?? 'Xóa công việc thất bại!',
      };
      dispatch({ type: SHOW_MESSAGE, payload: toastProps });
      return false;
    }
  };
};

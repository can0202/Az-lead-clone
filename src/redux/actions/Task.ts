import API from 'api/Request';
import { API_ENDPOINTS } from 'services/apiUrl';
import { SHOW_MESSAGE } from 'types/actions/Common.action';
import { UpdateFieldTaskAction } from 'shared/constants/AppVariables';
import { REQUEST_MUTED } from 'api/RequestEnum';

import { SPLIT_CHARACTER } from './Customer';
export const onGetTasks = (payload: any) => {
  return async (dispatch: any) => {
    try {
      const createdBy = payload.createdBy ? payload.createdBy : [];
      const reporters = payload.reporters ? payload.reporters : [];
      const assignees = payload.assignees ? payload.assignees : [];
      const priorities = payload.priorities ? payload.priorities : [];
      const jobTypes = payload.jobTypes ? payload.jobTypes : [];
      const status = payload.status ? payload.status : [];
      const customers = payload.customers ? payload.customers : [];
      const stickies = payload.stickies ? payload.stickies : [];
      const inventories = payload.inventories ? payload.inventories : [];
      const reqParams = {
        page: payload.page ?? 1,
        pageSize: payload.pageSize ?? 20,
        searchText: payload.searchText ?? '',
        status: Array.from(status)?.includes('') ? '' : status.toString(),
        createdBy: Array.from(createdBy)?.includes('')
          ? ''
          : createdBy.toString(),
        reporters: Array.from(reporters)?.includes('')
          ? ''
          : reporters.toString(),
        assignees: Array.from(assignees)?.includes('')
          ? ''
          : assignees.toString(),
        priorities: Array.from(priorities)?.includes('')
          ? ''
          : priorities.toString(),
        jobTypes: Array.from(jobTypes)?.includes('') ? '' : jobTypes.toString(),
        fromDate: payload.fromDate ? payload.fromDate.toString() : '',
        toDate: payload.toDate ? payload.toDate.toString() : '',
        taskCode: payload.taskCode ? payload.taskCode : '',
        isSubTaskMode: payload.isSubTaskMode ? true : false,
        projectCode: payload.projectCode ? payload.projectCode : '',
        customers: Array.from(customers)?.includes('')
          ? ''
          : customers.toString(),
        stickies: Array.from(stickies)?.includes('') ? '' : stickies.toString(),
        inventories: Array.from(inventories)?.includes('')
          ? ''
          : inventories.toString(),
        taskDateFilter: payload.taskDateFilter ? payload.taskDateFilter : '',
        sortType: payload.sortType ? payload.sortType : '',
        isLoadMore: payload.isLoadMore ?? false,
        isSearchForMe: payload.isSearchForMe ?? false,
      };
      const res = await API.get(API_ENDPOINTS.task.search, {
        params: reqParams,
      });
      return res?.data?.data;
    } catch (error: any) {
      return null;
    }
  };
};

export const onGetTasksKanban = (payload: any) => {
  return async (dispatch: any) => {
    try {
      const { projectCode } = payload;
      if (!projectCode) return;
      const createdBy = payload.createdBy ? payload.createdBy : [];
      const reporters = payload.reporters ? payload.reporters : [];
      const assignees = payload.assignees ? payload.assignees : [];
      const priorities = payload.priorities ? payload.priorities : [];
      const jobTypes = payload.jobTypes ? payload.jobTypes : [];
      const status = payload.status ? payload.status : [];
      const customers = payload.customers ? payload.customers : [];
      const stickies = payload.stickies ? payload.stickies : [];
      const reqParams = {
        page: payload.page ?? 1,
        pageSize: payload.pageSize ?? 10,
        searchText: payload.searchText ?? '',
        status: Array.from(status)?.includes('') ? '' : status.toString(),
        createdBy: Array.from(createdBy)?.includes('')
          ? ''
          : createdBy.toString(),
        reporters: Array.from(reporters)?.includes('')
          ? ''
          : reporters.toString(),
        assignees: Array.from(assignees)?.includes('')
          ? ''
          : assignees.toString(),
        priorities: Array.from(priorities)?.includes('')
          ? ''
          : priorities.toString(),
        jobTypes: Array.from(jobTypes)?.includes('') ? '' : jobTypes.toString(),
        fromDate: payload.fromDate ? payload.fromDate.toString() : '',
        toDate: payload.toDate ? payload.toDate.toString() : '',
        taskCode: payload.taskCode ? payload.taskCode : '',
        isSubTaskMode: payload.isSubTaskMode ? true : false,
        projectCode: payload.projectCode ? payload.projectCode : '',
        customers: Array.from(customers)?.includes('')
          ? ''
          : customers.toString(),
        stickies: Array.from(stickies)?.includes('') ? '' : stickies.toString(),
        taskDateFilter: payload.taskDateFilter ? payload.taskDateFilter : '',
        sortType: payload.sortType ? payload.sortType : '',
        isLoadMore: payload.isLoadMore ?? false,
        isSearchForMe: payload.isSearchForMe ?? false,
      };
      const res = await API.get(API_ENDPOINTS.task.get_tasks_kanban, {
        params: reqParams,
      });
      return res?.data?.data;
    } catch (error: any) {
      return null;
    }
  };
};

export const onGetTasksKanbanByWorkflow = (payload: any) => {
  return async (dispatch: any) => {
    try {
      const { projectCode } = payload;
      if (!projectCode) return;
      const createdBy = payload.createdBy ? payload.createdBy : [];
      const reporters = payload.reporters ? payload.reporters : [];
      const assignees = payload.assignees ? payload.assignees : [];
      const priorities = payload.priorities ? payload.priorities : [];
      const jobTypes = payload.jobTypes ? payload.jobTypes : [];
      const status = payload.status ? payload.status : [];
      const customers = payload.customers ? payload.customers : [];
      const stickies = payload.stickies ? payload.stickies : [];
      const reqParams = {
        page: payload.page ?? 1,
        pageSize: payload.pageSize ?? 10,
        searchText: payload.searchText ?? '',
        status: Array.from(status)?.includes('') ? '' : status.toString(),
        createdBy: Array.from(createdBy)?.includes('')
          ? ''
          : createdBy.toString(),
        reporters: Array.from(reporters)?.includes('')
          ? ''
          : reporters.toString(),
        assignees: Array.from(assignees)?.includes('')
          ? ''
          : assignees.toString(),
        priorities: Array.from(priorities)?.includes('')
          ? ''
          : priorities.toString(),
        jobTypes: Array.from(jobTypes)?.includes('') ? '' : jobTypes.toString(),
        fromDate: payload.fromDate ? payload.fromDate.toString() : '',
        toDate: payload.toDate ? payload.toDate.toString() : '',
        taskCode: payload.taskCode ? payload.taskCode : '',
        isSubTaskMode: payload.isSubTaskMode ? true : false,
        projectCode: payload.projectCode ? payload.projectCode : '',
        customers: Array.from(customers)?.includes('')
          ? ''
          : customers.toString(),
        stickies: Array.from(stickies)?.includes('') ? '' : stickies.toString(),
        taskDateFilter: payload.taskDateFilter ? payload.taskDateFilter : '',
        sortType: payload.sortType ? payload.sortType : '',
        isLoadMore: payload.isLoadMore ?? false,
        isSearchForMe: payload.isSearchForMe ?? false,
      };
      const res = await API.get(API_ENDPOINTS.task.get_tasks_kanban_by_status, {
        params: reqParams,
      });
      return res?.data?.data;
    } catch (error: any) {
      return null;
    }
  };
};

export const onGetTaskLogs = (payload: any) => {
  return async (dispatch: any) => {
    try {
      const types = payload.assignees ? payload.assignees : [];
      const reqParams = {
        page: payload.page ?? 1,
        pageSize: payload.pageSize ?? 10,
        searchText: payload.searchText ?? '',
        taskCode: payload.taskCode,
        types: Array.from(types)?.includes('') ? '' : types.toString(),
        isLoadMore: payload.isLoadMore ? true : false,
      };
      const res = await API.get(API_ENDPOINTS.task.get_tasks_logs, {
        params: reqParams,
      });
      return res?.data?.data;
    } catch (error: any) {
      return null;
    }
  };
};

export const onGetParentTask = (payload: any) => {
  return async (dispatch: any) => {
    try {
      const { page, pageSize, projectCode, taskCode, searchText, isLoadMore } =
        payload;
      if (!projectCode) {
        return;
      }
      const reqParams = {
        page: page ?? 1,
        pageSize: pageSize ?? 10,
        searchText: searchText,
        projectCode: projectCode,
        taskCode: taskCode || '',
        isLoadMore: !!isLoadMore,
        isAlphabet: !!payload.isAlphabet,
        viewMode: !!payload.viewMode,
      };
      const res = await API.get(API_ENDPOINTS.task.get_parent_tasks, {
        params: reqParams,
      });
      return res?.data?.data;
    } catch (error: any) {
      return null;
    }
  };
};

export const onGetTasksDetail = (taskCode: any) => {
  return async (dispatch: any) => {
    try {
      const config = {
        REQUEST_MUTED,
      };
      const res = await API.get(
        API_ENDPOINTS.task.get_details.replace('{taskCode}', taskCode),
        config,
      );
      return res?.data;
    } catch (error: any) {
      return error?.response?.data;
    }
  };
};

export const onGetEmployeeAvailableAssigneeForTask = (payload: any) => {
  return async (dispatch: any) => {
    try {
      const projectCode = payload.projectCode ? payload.projectCode : '';
      const taskEmployeeType = payload.taskEmployeeType
        ? payload.taskEmployeeType
        : [];
      if (!projectCode) {
        return;
      }
      const status = payload.status ? payload.status : [];
      const reqParams = {
        page: payload.page ?? 1,
        pageSize: payload.pageSize ?? 10,
        searchText: payload.searchText ?? '',
        isLoadMore: payload.isLoadMore ?? false,
        projectCode: payload.projectCode ?? '',
        taskCode: payload.taskCode ?? '',
        // taskEmployeeType:
        // 1: reporters
        // 2: assignees
        taskEmployeeType: Array.from(taskEmployeeType)?.includes('')
          ? ''
          : taskEmployeeType.toString(),
        status: Array.from(status)?.includes('') ? '' : status.toString(),
        isAlphabet: payload.isAlphabet ? true : false,
        viewMode: payload.viewMode ? true : false,
      };
      const res = await API.get(API_ENDPOINTS.task.search_available_employees, {
        params: reqParams,
      });
      return res?.data?.data;
    } catch (error: any) {
      return false;
    }
  };
};

export const onCreateTask = (payload: any) => {
  return async (dispatch: any) => {
    try {
      const atachments: Array<any> = payload.fileAttachments || [];
      const editorUrls: Array<any> = payload.editorUrls || [];
      const fileAttachments: Array<any> = [
        ...atachments?.map((file: any) => ({
          id: file.uid,
        })),
        ...editorUrls?.map((url: any) => ({ url: url })),
      ];
      const reporters: Array<any> = payload.reporters || [];
      const assignees: Array<any> = payload.assignees || [];
      const specialStaffInCharges: Array<any> =
        payload.specialStaffInCharges || [];
      const specialStaffInChargesExtra: Array<any> =
        payload.specialStaffInChargesExtra || [];
      const reqParams = {
        name: payload.name ? payload.name.toString().trimStart().trimEnd() : '',
        project: payload.project,
        progress: payload.progress,
        workflowStatus: payload.workflowStatus,
        parentTask: payload.parentTask,
        startDate: payload.startDate,
        endDate: payload.endDate,
        jobType: payload.jobType,
        priority: payload.priority,
        description: payload.description,
        customers: payload.customers,
        inventories: payload.inventories,
        reporters: reporters?.map((item: any) => {
          const codes = item?.code.split(SPLIT_CHARACTER);
          return {
            code: codes?.[0] || '',
            department: {
              code: codes?.[1] || '',
            },
            position: {
              code: codes?.[2] || '',
            },
          };
        }),
        assignees: assignees?.map((item: any) => {
          const codes = item?.code?.split(SPLIT_CHARACTER);
          return {
            code: codes?.[0] || '',
            department: {
              code: codes?.[1] || '',
            },
            position: {
              code: codes?.[2] || '',
            },
          };
        }),
        specialStaffInCharges: specialStaffInCharges?.map((item: any) => {
          const codes = item?.code?.split(SPLIT_CHARACTER);
          return {
            code: codes?.[0] || '',
            department: {
              code: codes?.[1] || '',
            },
            position: {
              code: codes?.[2] || '',
            },
          };
        }),
        specialStaffInChargesExtra: specialStaffInChargesExtra?.map(
          (item: any) => {
            const codes = item?.code?.split(SPLIT_CHARACTER);
            return {
              code: codes?.[0] || '',
              department: {
                code: codes?.[1] || '',
              },
              position: {
                code: codes?.[2] || '',
              },
            };
          },
        ),
        fileAttachments: fileAttachments,
      };
      return await API.post(API_ENDPOINTS.task.create, reqParams);
    } catch (error: any) {
      return false;
    }
  };
};

export const onUpdateTask = (payload: any) => {
  return async (dispatch: any) => {
    try {
      const atachments: Array<any> = payload.fileAttachments || [];
      const editorUrls: Array<any> = payload.editorUrls || [];
      const fileAttachments: Array<any> = [
        ...atachments?.map((file: any) => ({
          id: file.uid,
        })),
        ...editorUrls?.map((url: any) => ({ url: url })),
      ];
      const reporters: Array<any> = payload.reporters || [];
      const assignees: Array<any> = payload.assignees || [];
      const specialStaffInCharges: Array<any> =
        payload.specialStaffInCharges || [];
      const specialStaffInChargesExtra: Array<any> =
        payload.specialStaffInChargesExtra || [];
      const reqParams = {
        code: payload.code,
        name: payload.name ? payload.name.toString().trimStart().trimEnd() : '',
        project: payload.project,
        progress: payload.progress,
        workflowStatus: payload.workflowStatus,
        parentTask: payload.parentTask,
        startDate: payload.startDate,
        endDate: payload.endDate,
        jobType: payload.jobType,
        priority: payload.priority,
        description: payload.description,
        customers: payload.customers,
        inventories: payload.inventories,
        reporters: reporters?.map((item: any) => {
          const codes = item?.code?.split(SPLIT_CHARACTER);
          return {
            code: codes?.[0] || '',
            department: {
              code: codes?.[1] || '',
            },
            position: {
              code: codes?.[2] || '',
            },
          };
        }),
        assignees: assignees?.map((item: any) => {
          const codes = item?.code?.split(SPLIT_CHARACTER);
          return {
            code: codes?.[0] || '',
            department: {
              code: codes?.[1] || '',
            },
            position: {
              code: codes?.[2] || '',
            },
          };
        }),
        specialStaffInCharges: specialStaffInCharges?.map((item: any) => {
          const codes = item?.code?.split(SPLIT_CHARACTER);
          return {
            code: codes?.[0] || '',
            department: {
              code: codes?.[1] || '',
            },
            position: {
              code: codes?.[2] || '',
            },
          };
        }),
        specialStaffInChargesExtra: specialStaffInChargesExtra?.map(
          (item: any) => {
            const codes = item?.code?.split(SPLIT_CHARACTER);
            return {
              code: codes?.[0] || '',
              department: {
                code: codes?.[1] || '',
              },
              position: {
                code: codes?.[2] || '',
              },
            };
          },
        ),
        fileAttachments: fileAttachments,
      };
      await API.patch(API_ENDPOINTS.task.update, reqParams);

      return true;
    } catch (error: any) {
      const toastProps = {
        type: 'error',
        message: 'Thông báo',
        description: error?.message || 'Chỉnh sửa công việc thất bại!',
      };
      dispatch({ type: SHOW_MESSAGE, payload: toastProps });
      return false;
    }
  };
};

export const onDeleteTask = (taskCode: string) => {
  return async (dispatch: any) => {
    try {
      await API.delete(
        API_ENDPOINTS.task.delete.replace('{taskCode}', taskCode),
      );
      return true;
    } catch (error: any) {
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
      const res: any = await API.post(
        API_ENDPOINTS.departments.add_employees,
        reqParams,
      );
      const toastProps = {
        type: 'success',
        message: 'Thông báo',
        description:
          res?.data?.message || 'Thêm nhân viên vào phòng ban thành công!',
      };
      dispatch({ type: SHOW_MESSAGE, payload: toastProps });
      return true;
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

export const onAssginEmployee = (payload: any) => {
  return async (dispatch: any) => {
    try {
      const assignees: Array<any> = payload.assignees;
      const reqParams = {
        code: payload.code,
        assignees: assignees?.map((item: any) => {
          const codes = item?.code?.split(SPLIT_CHARACTER);
          return {
            code: codes?.[0] || '',
            department: {
              code: codes?.[1] || '',
            },
            position: {
              code: codes?.[2] || '',
            },
          };
        }),
      };
      await API.post(API_ENDPOINTS.task.assign_employee, reqParams);
      return true;
    } catch (error: any) {
      return false;
    }
  };
};

export const onGetTaskComments = (payload: any) => {
  return async (dispatch: any) => {
    try {
      const { page, pageSize, taskCode, isLoadMore } = payload;
      if (!taskCode) return;
      const reqParams = {
        page: page ?? 1,
        pageSize: pageSize ?? 10,
        taskCode: taskCode,
        isLoadMore: isLoadMore ? true : false,
        viewMode: !!payload.viewMode,
      };
      const res = await API.get(API_ENDPOINTS.task.get_task_comments, {
        params: reqParams,
      });
      return res?.data?.data;
    } catch (error: any) {
      return false;
    }
  };
};

export const onCreateTaskComment = (payload: any) => {
  return async (dispatch: any) => {
    try {
      const { taskCode, content, attachments } = payload;
      if (!taskCode) return;
      const reqParams = {
        taskCode: taskCode,
        content: content,
        fileAttachments: attachments ?? [],
      };
      await API.post(API_ENDPOINTS.task.create_task_comment, reqParams);
      return true;
    } catch (error: any) {
      const toastProps = {
        type: 'error',
        message: 'Thông báo',
        description: error?.message ?? `Thêm thảo luận thất bại!`,
      };
      dispatch({ type: SHOW_MESSAGE, payload: toastProps });
      return false;
    }
  };
};

export const onUpdateTaskComment = (payload: any) => {
  return async (dispatch: any) => {
    try {
      const { code, content, attachments } = payload;
      const reqParams = {
        code: code,
        content: content,
        fileAttachments: attachments,
      };
      const res: any = await API.patch(
        API_ENDPOINTS.task.update_task_comment,
        reqParams,
      );
      if (res) {
        const toastProps = {
          type: 'success',
          message: 'Thông báo',
          description: res?.data?.message ?? `Cập nhật thảo luận thành công!`,
        };
        dispatch({ type: SHOW_MESSAGE, payload: toastProps });
        return true;
      }
      return false;
    } catch (error: any) {
      const toastProps = {
        type: 'error',
        message: 'Thông báo',
        description: error?.message ?? `Cập nhật thảo luận thất bại!`,
      };
      dispatch({ type: SHOW_MESSAGE, payload: toastProps });
      return false;
    }
  };
};

export const onGetAllCommentsTaskLastest = (payload: any) => {
  return async (dispatch: any) => {
    try {
      const { taskCode, code, viewMode } = payload;
      const reqParams = {
        taskCode: taskCode,
        code: code,
        viewMode: !!viewMode,
      };
      const res = await API.get(API_ENDPOINTS.task.get_comments_task_latest, {
        params: reqParams,
      });
      return res?.data?.data;
    } catch (error: any) {
      return false;
    }
  };
};

export const onChangeRankModeKanbanIndex = (payload: any) => {
  return async (dispatch: any) => {
    try {
      const { code, workflowStatus, index } = payload;
      const reqParams = {
        currentCode: code,
        workflowStatus: workflowStatus
          ? {
              code: workflowStatus,
            }
          : null,
        index: index,
      };
      const res: any = await API.patch(
        API_ENDPOINTS.task.change_rank_mode_kanban,
        reqParams,
      );

      return res?.data?.data;
    } catch (error: any) {
      return false;
    }
  };
};

export const onUpdateTaskField = (payload: any) => {
  return async (dispatch: any) => {
    try {
      let fieldValue;
      const payloadFieldValues = payload.fieldValue ?? [];
      const fieldKey = payload.fieldKey;
      if (
        fieldKey == UpdateFieldTaskAction.REPORTERS ||
        fieldKey == UpdateFieldTaskAction.ASSIGNEES
      ) {
        fieldValue = payloadFieldValues?.map((item: any) => {
          const codes = item?.code?.split(SPLIT_CHARACTER);
          return {
            code: codes?.[0] || '',
            department: {
              code: codes?.[1] || '',
            },
            position: {
              code: codes?.[2] || '',
            },
          };
        });
      } else {
        fieldValue = payloadFieldValues;
      }
      const reqParams = {
        code: payload.code,
        fieldKey: fieldKey,
        fieldValue: fieldValue,
        fileAttachments: payload.fileAttachments ?? [],
      };
      const res: any = await API.patch(
        API_ENDPOINTS.task.update_field,
        reqParams,
      );
      const toastProps = {
        type: 'success',
        message: 'Thông báo',
        description: res?.data?.message || 'Chỉnh sửa thành công!',
      };
      dispatch({ type: SHOW_MESSAGE, payload: toastProps });
      return res?.data?.data;
    } catch (error: any) {
      const toastProps = {
        type: 'error',
        message: 'Thông báo',
        description: error?.message || 'Chỉnh sửa thất bại!',
      };
      dispatch({ type: SHOW_MESSAGE, payload: toastProps });
      return false;
    }
  };
};

export const onUploadTaskFile = (
  file: any,
  code: string,
  onProgress?: (percent: number) => void,
) => {
  return async (dispatch: any) => {
    try {
      let lastPercent = 0;
      const fmData = new FormData();
      const config = {
        headers: {
          'Content-Type': 'multipart/form-data',
          'Accept-Language': 'vi',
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
      fmData.append('code', code);
      const res = await API.post(
        API_ENDPOINTS.task.upload_file,
        fmData,
        config,
      );
      if (res) {
        const toastProps = {
          type: 'success',
          message: 'Thông báo',
          description: 'Tải lên file thành công!',
        };
        dispatch({ type: SHOW_MESSAGE, payload: toastProps });
      }
      return res?.data?.data;
    } catch (error) {
      const toastProps = {
        type: 'error',
        message: 'Thông báo',
        description: error?.message ?? 'Xóa thất bị!',
      };
      dispatch({ type: SHOW_MESSAGE, payload: toastProps });
      return false;
    }
  };
};

export const onDeleteTaskFile = (fileId: string) => {
  return async (dispatch: any) => {
    try {
      const res = await API.delete(
        API_ENDPOINTS.task.delete_task_file.replace('{fileId}', fileId),
      );
      if (res) {
        const toastProps = {
          type: 'success',
          message: 'Thông báo',
          description: 'Xóa file thành công.',
        };
        dispatch({ type: SHOW_MESSAGE, payload: toastProps });
        return true;
      }
      return false;
    } catch (error: any) {
      const toastProps = {
        type: 'error',
        message: 'Thông báo',
        description: error?.message ?? 'Xóa thất bại!',
      };
      dispatch({ type: SHOW_MESSAGE, payload: toastProps });
      return false;
    }
  };
};

export const onGetEmployeeMentionInProject = (payload: any) => {
  return async (dispatch: any) => {
    try {
      const reqParams = {
        page: payload.page ?? 1,
        pageSize: payload.pageSize ?? 10,
        searchText: payload.searchText ?? '',
        projectCode: payload.projectCode,
        viewMode: payload.viewMode ? true : false,
        isAlphabet: payload.isAlphabet ? true : false,
      };
      const res = await API.get(API_ENDPOINTS.task.get_employees_mentions, {
        params: reqParams,
      });
      return res?.data?.data;
    } catch (error: any) {
      return false;
    }
  };
};

export const onDeleteComment = (commentCode: string) => {
  return async (dispatch: any) => {
    try {
      const res = await API.delete(
        API_ENDPOINTS.task.delete_task_comment.replace(
          '{commentCode}',
          commentCode,
        ),
      );
      const toastProps = {
        type: 'success',
        message: 'Thông báo',
        description: res?.data?.message ?? 'Xóa thảo luận thành công!',
      };
      dispatch({ type: SHOW_MESSAGE, payload: toastProps });
      return true;
    } catch (error: any) {
      const toastProps = {
        type: 'error',
        message: 'Thông báo',
        description: error?.message ?? 'Xóa thảo luận thất bại!',
      };
      dispatch({ type: SHOW_MESSAGE, payload: toastProps });
      return false;
    }
  };
};

export const onCheckTaskAccess = (
  taskCode: string,
  p?: string,
  shopId?: string,
) => {
  return async (dispatch: any) => {
    try {
      const reqParams = {
        code: taskCode,
        p: p,
        shopId: shopId,
      };
      const config: any = {
        REQUEST_MUTED,
      };
      const res = await API.post(
        API_ENDPOINTS.task.check_task_access,
        reqParams,
        config,
      );
      return res?.data;
    } catch (error: any) {
      return error?.response?.data;
    }
  };
};

export const onUpdateStickyTask = (payload: any) => {
  return async (dispatch: any) => {
    try {
      const reqParams = {
        code: payload.code,
        isSticky: payload.isSticky ? true : false,
      };
      await API.patch(API_ENDPOINTS.task.update_sticky_task, reqParams);

      return true;
    } catch (error: any) {
      return false;
    }
  };
};

export const onGetTaskBreadcrumb = (taskCode: string) => {
  return async (dispatch: any) => {
    try {
      const res = await API.get(
        API_ENDPOINTS.task.get_task_breadcrumb.replace('{taskCode}', taskCode),
      );
      return res?.data?.data;
    } catch (error: any) {
      return [];
    }
  };
};

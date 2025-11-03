import API from 'api/Request';
import { API_ENDPOINTS } from 'services/apiUrl';

export const onGetDashBoardTimeSyncData = () => {
  return async (dispatch: any) => {
    try {
      const res = await API.get(
        API_ENDPOINTS.dashboard.get_dashboard_time_sync_data,
      );
      return res?.data?.data;
    } catch (error: any) {
      return null;
    }
  };
};

export const onGetDashboardStatistics = () => {
  return async (dispatch: any) => {
    try {
      const res = await API.get(
        API_ENDPOINTS.dashboard.get_dashboard_statistics,
      );
      return res?.data?.data;
    } catch (error: any) {
      return null;
    }
  };
};

export const onGetTasksStatistics = (params: any) => {
  return async (dispatch: any) => {
    try {
      const res = await API.get(
        API_ENDPOINTS.dashboard.get_dashboard_tasks_statistics,
        {
          params: params,
        },
      );
      return res?.data?.data;
    } catch (error: any) {
      return null;
    }
  };
};

export const onGetInventoriesGrowth = (params: any) => {
  return async (dispatch: any) => {
    try {
      const res = await API.get(
        API_ENDPOINTS.dashboard.get_dashboard_inventories_growth,
        {
          params,
        },
      );
      return res?.data?.data;
    } catch (error: any) {
      return null;
    }
  };
};

export const onGetCustomersGrowth = (params: any) => {
  return async (dispatch: any) => {
    try {
      const res = await API.get(
        API_ENDPOINTS.dashboard.get_dashboard_customer_growth,
        {
          params,
        },
      );
      return res?.data?.data;
    } catch (error: any) {
      return null;
    }
  };
};

export const onGetBirthdaysCustomers = (payload: {
  page: number;
  pageSize: number;
  isBirthdayToday: boolean;
}) => {
  return async (dispatch: any) => {
    try {
      const reqParams = {
        page: payload.page || 1,
        pageSize: payload.pageSize || 10,
        isBirthdayToday: payload.isBirthdayToday ? true : false,
      };
      const res = await API.get(API_ENDPOINTS.dashboard.get_dob_customers, {
        params: reqParams,
      });
      return res?.data?.data;
    } catch (error: any) {
      return null;
    }
  };
};

export const onGetRecentActivities = (params: any) => {
  return async (dispatch: any) => {
    try {
      const res = await API.get(API_ENDPOINTS.dashboard.get_recent_activities, {
        params,
      });
      return res?.data?.data;
    } catch (error: any) {
      return null;
    }
  };
};

export const onGetDepartmentRank = (params: any) => {
  return async (dispatch: any) => {
    try {
      const res = await API.get(API_ENDPOINTS.dashboard.get_department_rank, {
        params,
      });
      return res?.data?.data;
    } catch (error: any) {
      return null;
    }
  };
};

export const onGetEmployeeRank = (params: any) => {
  return async (dispatch: any) => {
    try {
      const res = await API.get(API_ENDPOINTS.dashboard.get_employee_rank, {
        params,
      });
      return res?.data?.data;
    } catch (error: any) {
      return null;
    }
  };
};

export const onGetRecentComments = (params: any) => {
  return async (dispatch: any) => {
    try {
      const res = await API.get(API_ENDPOINTS.dashboard.get_recent_comments, {
        params,
      });
      return res?.data?.data;
    } catch (error: any) {
      return null;
    }
  };
};

export const onGetCustomerStatus = async (params: any) => {
  try {
    const res = await API.get(
      API_ENDPOINTS.dashboard.get_dashboard_customer_status,
      {
        params,
      },
    );
    return res?.data?.data;
  } catch (error: any) {
    return null;
  }
};

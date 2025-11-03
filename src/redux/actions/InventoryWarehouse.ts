import { API_ENDPOINTS } from 'services/apiUrl';
import API from 'api/Request';

export const onSearchInventoryWarehouse = (payload?: any) => {
  return async (dispatch: any) => {
    try {
      const status = payload.status ? payload.status : [];
      const forms = payload.forms ? payload.forms : [];
      const reqParams = {
        searchText: payload.searchText ? payload.searchText : '',
        page: payload.page ? payload.page : 1,
        pageSize: payload.pageSize ? payload.pageSize : 10,
        projectCode: payload.project ? payload.project.toString() : null,
        formCodes: Array.from(forms)?.includes('') ? '' : forms.toString(),
        status: Array.from(status)?.includes('') ? '' : status.toString(),
        isSearchForMe: payload.isSearchForMe ? true : false,
        isAlphabet: payload.isAlphabet ? true : false,
        isLoadMore: payload.isLoadMore ? true : false,
        viewMode: payload.viewMode ? true : false,
      };
      const res = await API.get(API_ENDPOINTS.inventory_warehouse.search, {
        params: reqParams,
      });
      return res?.data?.data;
    } catch (_error) {
      return false;
    }
  };
};

export const onGetInventoryWarehouseDetailByCode = (
  inventoryWarehouseCode: string,
) => {
  return async (dispatch: any) => {
    try {
      const res = await API.get(
        API_ENDPOINTS.inventory_warehouse.get_detail.replace(
          '{inventoryWarehouseCode}',
          inventoryWarehouseCode,
        ),
      );
      return res?.data?.data;
    } catch (_error) {
      return false;
    }
  };
};

export const onCreateInventoryWareHouse = (payload: any) => {
  return async (dispatch: any) => {
    try {
      const reqParams = {
        name: payload.name,
        form: {
          code: payload.form,
        },
      };
      return await API.post(
        API_ENDPOINTS.inventory_warehouse.create,
        reqParams,
      );
    } catch (error: any) {
      return false;
    }
  };
};

export const onUpdateInventoryWarehouse = (payload?: any) => {
  return async (dispatch: any) => {
    try {
      const reqParams = {
        code: payload.code,
        name: payload.name,
        form: payload.form
          ? {
              code: payload.form,
            }
          : null,
        project: payload.project
          ? {
              code: payload.project,
            }
          : null,
      };
      return await API.patch(
        API_ENDPOINTS.inventory_warehouse.update,
        reqParams,
      );
    } catch (error) {
      return false;
    }
  };
};

export const onDeleteInventoryWarehouse = (code: string) => {
  return async (dispatch: any) => {
    try {
      return await API.delete(
        API_ENDPOINTS.inventory_warehouse.delete.replace(
          '{inventoryWarehouseCode}',
          code,
        ),
      );
    } catch (error: any) {
      return false;
    }
  };
};

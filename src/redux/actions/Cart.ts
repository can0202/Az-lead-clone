import { API_ENDPOINTS } from 'services/apiUrl';
import API from 'api/Request';
import { REQUEST_MUTED } from 'api/RequestEnum';

export const onGetCarts = (payload: any) => {
  const {
    page,
    pageSize,
    searchText,
    formCodes,
    inventoryWarehouseCode,
    isSearchFor,
    isAlphabet,
    isSearchCart,
    dynamicQuery,
  } = payload;
  const formCodesList = formCodes ? [formCodes] : [];
  const warehouseCodesList = inventoryWarehouseCode
    ? inventoryWarehouseCode
    : [];
  return async (dispatch: any) => {
    try {
      const config: any = {
        REQUEST_MUTED,
      };
      const reqParams = {
        page: page || 1,
        pageSize: pageSize || 10,
        searchText: searchText || '',
        formCodes: formCodesList,
        inventoryWarehouseCode: Array.from(warehouseCodesList)?.includes('')
          ? []
          : warehouseCodesList,
        isSearchFor: isSearchFor,
        isAlphabet: isAlphabet ? true : false,
        isSearchCart: isSearchCart ? true : false,
        dynamicQuery: dynamicQuery,
      };
      const res = await API.post(
        API_ENDPOINTS.cart.search_by_advance_filter,
        reqParams,
        config,
      );

      return res?.data?.data;
    } catch (_error) {
      return false;
    }
  };
};

export const onGetCartInventoryType = (payload?: any) => {
  return async () => {
    try {
      const types = payload.types ? payload.types : [];
      const status = payload.status ? payload.status : [];
      const projects = payload.projects ? payload.projects : [];
      const reqParams = {
        page: payload.page,
        pageSize: payload.pageSize,
        searchText: payload.searchText,
        inventoryWarehouseCode: payload.inventoryWarehouseCode,
        projectCode: Array.from(projects)?.includes('')
          ? ''
          : projects.toString(),
        status: Array.from(status)?.includes('') ? '' : status.toString(),
        types: Array.from(types)?.includes('') ? '' : types.toString(),
        isLoadMore: payload.isLoadMore ? true : false,
        isSearchForMe: payload.isSearchForMe ? true : false,
        isAlphabet: payload.isAlphabet ? true : false,
      };
      const res = await API.get(API_ENDPOINTS.cart.search_inventory_type, {
        params: reqParams,
      });
      return res?.data?.data;
    } catch (_error) {
      return false;
    }
  };
};

export const onGetCartInventoryDetail = (payload?: any) => {
  return async (dispatch: any) => {
    const types = payload.types ? payload.types : [];
    const status = payload.status ? payload.status : [];
    const projects = payload.projects ? payload.projects : [];
    const reqParams = {
      page: payload.page,
      pageSize: payload.pageSize,
      searchText: payload.searchText,
      inventoryWarehouseCode: payload.inventoryWarehouseCode,
      projectCode: Array.from(projects)?.includes('')
        ? ''
        : projects.toString(),
      status: Array.from(status)?.includes('') ? '' : status.toString(),
      types: Array.from(types)?.includes('') ? '' : types.toString(),
      isSearchForMe: payload.isSearchForMe ? true : false,
      isLoadMore: payload.isLoadMore ? true : false,
      isAlphabet: payload.isAlphabet ? true : false,
    };
    try {
      const res = await API.get(API_ENDPOINTS.cart.search_inventory_detail, {
        params: reqParams,
      });
      return res?.data?.data;
    } catch (_error) {
      return false;
    }
  };
};

export const onGetCartDetailByCode = (cartCode: string) => {
  return async (dispatch: any) => {
    try {
      const res = await API.get(
        API_ENDPOINTS.inventory_warehouse.get_detail.replace(
          '{cartCode}',
          cartCode,
        ),
      );
      return res?.data?.data;
    } catch (_error) {
      return false;
    }
  };
};

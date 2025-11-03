import { API_ENDPOINTS } from 'services/apiUrl';
import API from 'api/Request';
import { ProductFilterProps } from 'types/payload/Product.payload';
import { REQUEST_MUTED } from 'api/RequestEnum';

export const onGetProducts = (payload: ProductFilterProps) => {
  const {
    page,
    pageSize,
    searchText,
    formCodes,
    approveStatus,
    inventoryWarehouseCode,
    fromDate,
    toDate,
    isSearchFor,
    isAlphabet,
    isSearchCart,
    createdBy,
    dynamicQuery,
  } = payload;
  const approveStatusList = approveStatus || [];
  const formCodesList = formCodes ? [formCodes] : [];
  const warehouseCodesList = inventoryWarehouseCode
    ? inventoryWarehouseCode
    : [];
  const createdByList = createdBy || [];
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
        fromDate: fromDate ? fromDate.toString() : '',
        toDate: toDate ? toDate.toString() : '',
        approveStatus: Array.from(approveStatusList)?.includes('')
          ? []
          : approveStatusList,
        inventoryWarehouseCode: Array.from(warehouseCodesList)?.includes('')
          ? []
          : warehouseCodesList,
        createdBy: Array.from(createdByList)?.includes('') ? [] : createdByList,
        isSearchFor: isSearchFor,
        isAlphabet: isAlphabet ? true : false,
        isSearchCart: isSearchCart ? true : false,
        dynamicQuery: dynamicQuery,
      };
      const res = await API.post(
        API_ENDPOINTS.products.search_by_advance_filter,
        reqParams,
        config,
      );

      return res?.data?.data;
    } catch (_error) {
      return false;
    }
  };
};

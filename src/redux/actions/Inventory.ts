import { API_ENDPOINTS } from 'services/apiUrl';
import API from 'api/Request';
import { InventoryApprovalType } from 'components/organism/Inventories/InventoriesPanel/types';
import { getUrlFromEditorHtml } from 'utils/StringHelper';
import { REQUEST_MUTED } from 'api/RequestEnum';
import { SHOW_MESSAGE } from 'types/actions/Common.action';

import { SPLIT_CHARACTER } from './Customer';

export function getBoundary(contentType) {
  const match = contentType.match(/boundary=(?:"([^"]+)"|([^;]+))/i);
  return match ? match[1] || match[2] : '';
}

export const onSubmitInventoriesFile = () => {
  return async (dispatch: any) => {
    try {
      const configs: any = {
        REQUEST_MUTED,
      };
      const res: any = await API.post(
        API_ENDPOINTS.inventory.submit_inventories_file,
        {},
        configs,
      );
      return res?.data?.data;
    } catch (error: any) {
      return false;
    }
  };
};

export const onCreateInventory = (payload: any) => {
  return async (dispatch: any) => {
    try {
      const description = payload?.description;
      const propertyList: object = payload?.propertyList || {};
      const inventoryWarehouse = payload?.inventoryWarehouse;
      const inventoryImages: Array<any> = payload?.inventoryImages || [];
      const thumbnailImages: Array<any> = payload?.thumbnailImages || [];
      const editorUrls: Array<any> = getUrlFromEditorHtml(description);
      let fileAttachments: Array<any> = [
        ...thumbnailImages,
        ...inventoryImages,
      ];
      fileAttachments = fileAttachments.filter(
        (file: any) => file?.status == 'done',
      );
      const fileAttachmentCodes: Array<any> = [
        ...fileAttachments
          ?.filter((file: any) => !file?.error)
          ?.map((file: any, index) => ({
            id: file.uid,
            type: index == 0 ? '1' : '2',
          })),
        ...editorUrls?.map((url: any) => ({ url: url })),
      ];
      const inventoryDetails: Array<any> = [];
      for (const [key, value] of Object.entries(propertyList)) {
        const pickListCode = value.pickListCode;
        const data = {
          configProperty: {
            code: value.code,
            configPickList: pickListCode
              ? {
                  code: pickListCode,
                }
              : null,
          },
          value: value?.value,
        };
        inventoryDetails.push(data);
      }

      const labelChecked = payload?.labelChecked;
      const price = labelChecked ? null : payload?.price;
      const reqParams = {
        productCode: payload?.productCode,
        price: price,
        name: payload?.name,
        description: payload?.description || '',
        inventoryDetails: inventoryDetails,
        inventoryWarehouse: inventoryWarehouse
          ? {
              code: inventoryWarehouse?.code,
            }
          : null,
        fileAttachments: fileAttachmentCodes ?? [],
        video: payload?.video,
      };
      return await API.post(API_ENDPOINTS.inventory.create, reqParams);
    } catch (error: any) {
      return false;
    }
  };
};

export const onUpdateInventory = (payload: any) => {
  return async (dispatch: any) => {
    try {
      if (!payload) return;
      const propertyList: object = payload?.propertyList || {};
      const inventoryWarehouse = payload?.inventoryWarehouse;
      const description = payload?.description;
      const inventoryImages: Array<any> = payload?.inventoryImages || [];
      const thumbnailImages: Array<any> = payload?.thumbnailImages || [];
      const editorUrls: Array<any> = getUrlFromEditorHtml(description);
      let fileAttachments: Array<any> = [
        ...thumbnailImages,
        ...inventoryImages,
      ];
      fileAttachments = fileAttachments.filter(
        (file: any) => file?.status == 'done',
      );
      const fileAttachmentCodes: Array<any> = [
        ...fileAttachments?.map((file: any, index) => ({
          id: file?.uid,
          type: index == 0 ? '1' : '2',
        })),
        ...editorUrls?.map((url: any) => ({ url: url })),
      ];
      const inventoryDetails: Array<any> = [];
      for (const [key, value] of Object.entries(propertyList)) {
        const pickListCode = value.pickListCode;
        const data = {
          configProperty: {
            code: value.code,
            configPickList: pickListCode
              ? {
                  code: pickListCode,
                }
              : null,
          },
          value: value?.value,
        };
        inventoryDetails.push(data);
      }
      const labelChecked = payload?.labelChecked;
      const price = labelChecked ? null : payload?.price;
      const reqParams = {
        productCode: payload?.productCode,
        price: price,
        name: payload?.name,
        code: payload?.code,
        description: payload?.description || '',
        inventoryDetails: inventoryDetails,
        inventoryWarehouse: inventoryWarehouse
          ? {
              code: inventoryWarehouse?.code,
            }
          : null,
        fileAttachments: fileAttachmentCodes ?? [],
        video: payload?.video,
      };

      return await API.patch(API_ENDPOINTS.inventory.update, reqParams);
    } catch (error: any) {
      return false;
    }
  };
};

export const onGetInventories = (payload: any) => {
  return async (dispatch: any) => {
    try {
      const status = payload.status ? payload.status : [];
      const approveStatus = payload.approveStatus ? payload.approveStatus : [];
      const projects = payload.projects ? payload.projects : [];
      const reqParams = {
        page: payload.page || 1,
        pageSize: payload.pageSize || 10,
        searchText: payload.searchText || '',
        inventoryWarehouseCode:
          payload.inventoryWarehouseCode?.toString() || '',
        projectCode: Array.from(projects)?.includes('')
          ? ''
          : projects.toString(),
        status: Array.from(status)?.includes('') ? '' : status.toString(),
        approveStatus: Array.from(approveStatus)?.includes('')
          ? ''
          : approveStatus.toString(),
        excludeInventorySuccess: !!payload.excludeInventorySuccess,
        isAlphabet: !!payload.isAlphabet,
        isLoadMore: !!payload.isLoadMore,
        viewMode: !!payload.viewMode,
      };
      const res = await API.get(API_ENDPOINTS.inventory.search, {
        params: reqParams,
      });
      return res?.data?.data;
    } catch (_error) {
      return false;
    }
  };
};

export const onGetInventoriesByAdvanceFilter = (payload: any) => {
  return async (dispatch: any) => {
    try {
      const config: any = {
        REQUEST_MUTED,
      };
      const {
        page,
        pageSize,
        searchText,
        inventoryWarehouseCode,
        projects,
        status,
        approveStatus,
        excludeInventorySuccess,
        isAlphabet,
        isLoadMore,
        viewMode,
        ...rest
      } = payload;
      const projectList = projects || [];
      const statusList = status || [];
      const approveStatusList = approveStatus || [];
      const reqParams = {
        page: page || 1,
        pageSize: pageSize || 10,
        searchText: searchText || '',
        inventoryWarehouseCode: inventoryWarehouseCode
          ? [inventoryWarehouseCode]
          : [],
        projectCode: Array.from(projectList)?.includes('') ? [] : projectList,
        status: Array.from(statusList)?.includes('') ? [] : statusList,
        approveStatus: Array.from(approveStatusList)?.includes('')
          ? []
          : approveStatusList,
        excludeInventorySuccess: !!excludeInventorySuccess,
        isAlphabet: !!isAlphabet,
        isLoadMore: !!isLoadMore,
        viewMode: !!viewMode,
        dynamicQuery: {
          ...rest,
        },
      };
      const res = await API.post(
        API_ENDPOINTS.inventory.search_by_advance_filter,
        reqParams,
        config,
      );
      return res?.data?.data;
    } catch (_error) {
      return false;
    }
  };
};

export const onDeleteInventory = (inventoryCode: string) => {
  return async (dispatch: any) => {
    try {
      return await API.delete(
        API_ENDPOINTS.inventory.delete.replace(
          '{inventoryCode}',
          inventoryCode,
        ),
      );
    } catch (error: any) {
      return false;
    }
  };
};

export const onImportExcelForm = (file: any) => {
  return async (dispatch: any) => {
    const formData = new FormData();
    formData.append('upload', file);
    const config = {
      headers: {
        'Content-Type': 'multipart/form-data',
        'Accept-Language': 'vi',
      },
    };
    try {
      const res = await API.post(
        API_ENDPOINTS.inventory.import_excel_form,
        formData,
        config,
      );
      return res?.data?.data;
    } catch (_error) {
      return false;
    }
  };
};

export const onGetExcelRecordsByKey = (payload: any) => {
  return async (dispatch: any) => {
    const reqParams = {
      page: payload.page,
      pageSize: payload.pageSize,
      type: payload.type,
    };
    try {
      const res = await API.get(
        API_ENDPOINTS.inventory.review_inventories_file,
        {
          params: reqParams,
        },
      );
      return res?.data?.data;
    } catch (_error) {
      return false;
    }
  };
};

export const onGetInventoryDetailByCode = (
  inventoryCode: string,
  isViewInfo?: boolean,
) => {
  return async (dispatch: any) => {
    try {
      const reqParams = {
        isViewInfo: isViewInfo ? true : false,
      };
      const res = await API.get(
        API_ENDPOINTS.inventory.get_detail.replace(
          '{inventoryCode}',
          inventoryCode,
        ),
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

export const onUploadInventoriesFile = (file: any, warehouseCode: string) => {
  return async (dispatch: any) => {
    const formData = new FormData();
    formData.append('upload', file);
    formData.append('warehouseCode', warehouseCode);
    const config = {
      headers: {
        'Content-Type': 'multipart/form-data',
        'Accept-Language': 'vi',
      },
      REQUEST_MUTED,
    };
    try {
      const res = await API.post(
        API_ENDPOINTS.inventory.upload_inventories_file,
        formData,
        config,
      );
      return res?.data;
    } catch (error: any) {
      const toastProps = {
        type: 'error',
        message: 'Thông báo',
        description: error?.message,
      };
      dispatch({ type: SHOW_MESSAGE, payload: toastProps });
      return false;
    }
  };
};

export const onDownloadList = async (payload: any) => {
  try {
    const reqParams = {
      type: payload.type,
    };
    const res = await API.get(
      API_ENDPOINTS.inventory.download_inventories_file,
      {
        params: reqParams,
        responseType: 'blob',
      },
    );
    return res;
  } catch (_error) {
    return false;
  }
};

export const onGetInventoryAccess = (taskCode: string, p: string) => {
  return async (dispatch: any) => {
    try {
      const reqParams = {
        code: taskCode,
        p: p,
      };
      const config: any = {
        REQUEST_MUTED,
      };
      const res = await API.post(
        API_ENDPOINTS.inventory.check_access,
        reqParams,
        config,
      );
      return res?.data;
    } catch (error: any) {
      return error?.response?.data;
    }
  };
};

export const onSendApprovalInventory = (payload: {
  code: string;
  status: InventoryApprovalType;
  reason?: string;
  employeeCode?: string;
}) => {
  return async (dispatch: any) => {
    try {
      const codes = payload?.employeeCode?.split(SPLIT_CHARACTER);
      const approvalBy = codes
        ? {
            code: codes?.[0] || '',
            department: {
              code: codes?.[1] || '',
            },
            position: {
              code: codes?.[2] || '',
            },
          }
        : null;
      const reqParams = {
        code: payload.code,
        status: payload.status,
        reason: payload.reason,
        approvalBy: approvalBy,
      };

      return await API.post(API_ENDPOINTS.inventory.send_approve, reqParams);
    } catch (error: any) {
      return false;
    }
  };
};

export const onGetDuplicateInventories = (payload: any) => {
  return async (dispatch: any) => {
    try {
      const reqParams = {
        page: payload.page || 1,
        pageSize: payload.pageSize || 10,
        searchText: payload.searchText,
        productCode: payload.productCode || '',
      };
      const res = await API.get(API_ENDPOINTS.inventory.search_duplicate, {
        params: reqParams,
      });
      return res?.data?.data;
    } catch (_error) {
      return false;
    }
  };
};

export const onCheckDuplicateInventories = async (productCode: string) => {
  try {
    const reqParams = {
      productCode: productCode,
    };
    const config: any = {
      REQUEST_MUTED,
    };
    const res = await API.post(
      API_ENDPOINTS.inventory.check_duplicate,
      reqParams,
      config,
    );
    return res?.data?.data;
  } catch (_error) {
    return false;
  }
};

export const onCheckInventoriesAccess = async (payload: {
  shopId: string;
  code: string;
}) => {
  try {
    const reqParams = {
      shopId: payload?.shopId,
      code: payload?.code,
    };
    const config: any = {
      REQUEST_MUTED,
    };
    const res = await API.post(
      API_ENDPOINTS.inventory.check_access,
      reqParams,
      config,
    );
    return res?.data;
  } catch (error) {
    return error?.response?.data;
  }
};

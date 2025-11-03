import { API_ENDPOINTS } from 'services/apiUrl';
import API from 'api/Request';
import { SHOW_MESSAGE } from 'types/actions/Common.action';
import { REQUEST_MUTED } from 'api/RequestEnum';

export const SPLIT_CHARACTER = '$';
export const onGetCustomerList = (payload?: any) => {
  return async (dispatch: any) => {
    try {
      const status = payload.status ? payload.status : [];
      const staffInCharges = payload.staffInCharges
        ? payload.staffInCharges
        : [];
      const customerGroup = payload.customerGroup ? payload.customerGroup : [];
      const customerSource = payload.customerSource
        ? payload.customerSource
        : [];
      const createdBy = payload.createdBy ? payload.createdBy : [];
      const stickies = payload.stickies ? payload.stickies : [];
      const reqParams = {
        page: payload.page,
        pageSize: payload.pageSize,
        searchText: payload.searchText,
        staffInCharges: staffInCharges.toString(),
        status: Array.from(status)?.includes('') ? '' : status.toString(),
        customerGroup: Array.from(customerGroup)?.includes('')
          ? ''
          : customerGroup.toString(),
        customerSource: Array.from(customerSource)?.includes('')
          ? ''
          : customerSource.toString(),
        createdBy: Array.from(createdBy)?.includes('')
          ? ''
          : createdBy.toString(),
        tags: payload.tags ? payload.tags.toString() : '',
        province: payload.province ?? '',
        district: payload.district ?? '',
        wards: payload.wards ?? '',
        fromDateOfBirth: payload.fromDateOfBirth
          ? payload.fromDateOfBirth.toString()
          : '',
        toDateOfBirth: payload.toDateOfBirth
          ? payload.toDateOfBirth.toString()
          : '',
        fromBirthDay: payload.fromBirthDay
          ? payload.fromBirthDay.toString()
          : '',
        toBirthDay: payload.toBirthDay ? payload.toBirthDay.toString() : '',
        stickies: Array.from(stickies)?.includes('') ? '' : stickies.toString(),
        sortType: payload.sortType ? payload.sortType : '',
        isLoadMore: !!payload.isLoadMore,
        isSearchForMe: !!payload.isSearchForMe,
        isAlphabet: !!payload.isAlphabet,
        viewMode: !!payload.viewMode,
        includeNoneItem: !!payload.includeNoneItem,
      };

      const res = await API.get(API_ENDPOINTS.customer.search, {
        params: reqParams,
      });
      return res?.data?.data;
    } catch (_error) {
      return null;
    }
  };
};

export const onSearchCustomerModeKanban = (payload: any) => {
  return async (dispatch: any) => {
    try {
      const status = payload.status ? payload.status : [];
      const staffInCharges = payload.staffInCharges
        ? payload.staffInCharges
        : [];
      const customerGroup = payload.customerGroup ? payload.customerGroup : [];
      const customerSource = payload.customerSource
        ? payload.customerSource
        : [];
      const createdBy = payload.createdBy ? payload.createdBy : [];
      const stickies = payload.stickies ? payload.stickies : [];
      const reqParams = {
        page: payload.page,
        pageSize: payload.pageSize,
        searchText: payload.searchText,
        staffInCharges: staffInCharges.toString(),
        status: Array.from(status)?.includes('') ? '' : status.toString(),
        customerGroup: Array.from(customerGroup)?.includes('')
          ? ''
          : customerGroup.toString(),
        customerSource: Array.from(customerSource)?.includes('')
          ? ''
          : customerSource.toString(),
        createdBy: Array.from(createdBy)?.includes('')
          ? ''
          : createdBy.toString(),
        tags: payload.tags ? payload.tags.toString() : '',
        province: payload.province ?? '',
        district: payload.district ?? '',
        wards: payload.wards ?? '',
        fromDateOfBirth: payload.fromDateOfBirth
          ? payload.fromDateOfBirth.toString()
          : '',
        toDateOfBirth: payload.toDateOfBirth
          ? payload.toDateOfBirth.toString()
          : '',
        fromBirthDay: payload.fromBirthDay
          ? payload.fromBirthDay.toString()
          : '',
        toBirthDay: payload.toBirthDay ? payload.toBirthDay.toString() : '',
        stickies: Array.from(stickies)?.includes('') ? '' : stickies.toString(),
        sortType: payload.sortType ? payload.sortType : '',
        isLoadMore: !!payload.isLoadMore,
        isSearchForMe: !!payload.isSearchForMe,
        isAlphabet: !!payload.isAlphabet,
        viewMode: !!payload.viewMode,
      };
      const res = await API.get(API_ENDPOINTS.customer.get_customer_kanban, {
        params: reqParams,
      });
      return res?.data?.data;
    } catch (_error) {
      return null;
    }
  };
};

export const onGetRelatedCustomers = (payload?: any) => {
  return async (dispatch: any) => {
    try {
      const reqParams = {
        page: payload?.page ?? 1,
        pageSize: payload?.pageSize ?? 100,
        searchText: payload?.searchText,
        viewMode: !!payload?.viewMode,
        isLoadMore: !!payload?.isLoadMore,
        isAlphabet: !!payload?.isAlphabet,
      };
      const res = await API.get(API_ENDPOINTS.customer.get_related_customers, {
        params: reqParams,
      });
      return res?.data?.data;
    } catch (_error) {
      return null;
    }
  };
};

export const onGetCustomerDetailByCode = (
  customerCode: string,
  isViewInfo?: boolean,
) => {
  return async (dispatch: any) => {
    try {
      const reqParams = {
        isViewInfo: isViewInfo ? true : false,
      };
      const res = await API.get(
        API_ENDPOINTS.customer.get_details.replace(
          '{customerCode}',
          customerCode,
        ),
        {
          params: reqParams,
        },
      );
      return res?.data;
    } catch (error) {
      if (error?.response.status == 403) {
        const toastProps = {
          type: 'error',
          message: 'Thông báo',
          description: error?.message || 'Bạn không có quyền truy cập!',
        };
        dispatch({ type: SHOW_MESSAGE, payload: toastProps });
      }

      return error?.response?.data;
    }
  };
};

export const onCreateCustomer = (payload: any) => {
  return async (dispatch: any) => {
    try {
      const propertyList: object = payload.propertyList || {};
      const checkbox = payload.checkbox;
      const customerDetails: Array<any> = [];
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
        customerDetails.push(data);
      }
      const fileAttachments: Array<any> = payload?.fileAttachments || [];
      const fileAttachmentsIds = fileAttachments?.map((file: any) => {
        return {
          id: file?.uid?.toString(),
        };
      });
      const staffInCharges: Array<any> = payload.staffInCharges || [];
      const specialStaffInChargesExtra: Array<any> =
        payload.specialStaffInChargesExtra || [];
      const specialStaffInCharges: Array<any> =
        payload.specialStaffInCharges || [];
      const avatar: Array<any> = payload?.avatar || [];
      const firstAvatarId = avatar?.find(() => true)?.toString() || null;
      const avatarIds = firstAvatarId ? { id: firstAvatarId } : null;
      const tags: Array<any> = payload?.tags || [];
      const customerContacts: Array<any> = payload?.customerContacts || [];

      const reqParams = {
        avatar: avatarIds,
        name: payload.name ?? '',
        phone: payload.phone ?? '',
        email: payload.email ?? '',
        status: payload.status
          ? {
              code: payload.status.toString(),
            }
          : null,
        customerSource: payload.customerSource
          ? {
              code: payload.customerSource.toString(),
            }
          : null,
        customerGroup: payload.customerGroup
          ? {
              code: payload.customerGroup.toString(),
            }
          : null,
        staffInCharges: staffInCharges
          ? staffInCharges?.map((item: any) => {
              const codes = item?.split(SPLIT_CHARACTER);
              return {
                code: codes?.[0] || '',
                department: {
                  code: codes?.[1] || '',
                },
                position: {
                  code: codes?.[2] || '',
                },
              };
            })
          : [],
        specialStaffInCharges:
          specialStaffInCharges && checkbox
            ? specialStaffInCharges.map((item: any) => {
                const codes = item?.split(SPLIT_CHARACTER);
                return {
                  code: codes?.[0] || '',
                  department: {
                    code: codes?.[1] || '',
                  },
                  position: {
                    code: codes?.[2] || '',
                  },
                };
              })
            : [],
        specialStaffInChargesExtra:
          specialStaffInChargesExtra && checkbox
            ? specialStaffInChargesExtra?.map((item: any) => {
                const codes = item.split(SPLIT_CHARACTER);
                return {
                  code: codes?.[0] || '',
                  department: {
                    code: codes?.[1] || '',
                  },
                  position: {
                    code: codes?.[2] || '',
                  },
                };
              })
            : [],
        fileAttachments: fileAttachmentsIds,
        customerDetails: customerDetails,
        customerContacts: customerContacts.map((item) => {
          return {
            name: item?.name || '',
            phone: item?.phone || '',
            email: item?.email || '',
            address: item?.address || '',
            relation: item?.relation || '',
            isMain: item?.isMain ? true : false,
          };
        }),
        customerWarehouse: {
          code: 'KKH1-HT',
        },
        customerType: payload.customerType
          ? {
              code: payload?.customerType?.toString(),
            }
          : null,
        description: payload.description,
        tags: tags.map((item: any) => {
          return {
            code: item.toString(),
          };
        }),
        inventoryInterested: payload.inventoryInterested
          ? payload.inventoryInterested?.map((item: any) => {
              return {
                code: item.toString(),
              };
            })
          : [],
      };
      await API.post(API_ENDPOINTS.customer.create, reqParams);
      return true;
    } catch (error: any) {
      dispatch({
        type: SHOW_MESSAGE,
        payload: {
          type: 'error',
          message: 'Thông báo',
          description: error?.message
            ? error?.message
            : 'Thêm khách hàng thất bại!',
        },
      });
      return false;
    }
  };
};

export const onUpdateCustomer = (payload: any) => {
  return async (dispatch: any) => {
    try {
      const checkbox = payload.checkbox;
      const propertyList: object = payload.propertyList || {};
      const customerDetails: Array<any> = [];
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
        customerDetails.push(data);
      }
      const fileAttachments: Array<any> = payload?.fileAttachments || [];
      const fileAttachmentsIds = fileAttachments?.map((file: any) => {
        return {
          id: file?.uid?.toString(),
        };
      });

      const avatar: Array<any> = payload?.avatar || [];
      const firstAvatarId = avatar?.find(() => true)?.toString() ?? null;
      const avatarIds = firstAvatarId ? { id: firstAvatarId } : null;
      const staffInCharges: Array<any> = payload?.staffInCharges || [];
      const specialStaffInChargesExtra: Array<any> =
        payload?.specialStaffInChargesExtra || [];
      const specialStaffInCharges: Array<any> =
        payload?.specialStaffInCharges || [];
      const tags: Array<any> = payload.tags ?? [];
      const customerContacts: Array<any> = payload?.customerContacts ?? [];
      const reqParams = {
        code: payload.customerCode ?? '',
        avatar: avatarIds,
        name: payload.name ?? '',
        phone: payload.phone ?? '',
        email: payload.email ?? '',
        status: payload.status
          ? {
              code: payload.status.toString(),
            }
          : null,
        customerSource: payload?.customerSource
          ? {
              code: payload?.customerSource.toString(),
            }
          : null,
        customerGroup: payload?.customerGroup
          ? {
              code: payload?.customerGroup.toString(),
            }
          : null,
        staffInCharges: staffInCharges
          ? staffInCharges?.map((item: any) => {
              const codes = item.split(SPLIT_CHARACTER);
              return {
                code: codes?.[0] || '',
                department: {
                  code: codes?.[1] || '',
                },
                position: {
                  code: codes?.[2] || '',
                },
              };
            })
          : [],
        specialStaffInCharges:
          specialStaffInCharges && checkbox
            ? specialStaffInCharges?.map((item: any) => {
                const codes = item?.split(SPLIT_CHARACTER);
                return {
                  code: codes?.[0] || '',
                  department: {
                    code: codes?.[1] || '',
                  },
                  position: {
                    code: codes?.[2] || '',
                  },
                };
              })
            : [],
        specialStaffInChargesExtra:
          specialStaffInChargesExtra && checkbox
            ? specialStaffInChargesExtra?.map((item: any) => {
                const codes = item?.split(SPLIT_CHARACTER);
                return {
                  code: codes?.[0] || '',
                  department: {
                    code: codes?.[1] || '',
                  },
                  position: {
                    code: codes?.[2] || '',
                  },
                };
              })
            : [],
        fileAttachments: fileAttachmentsIds,
        customerDetails: customerDetails,
        customerWarehouse: {
          code: 'KKH1-HT',
        },
        description: payload.description,
        tags: tags?.map((item: any) => {
          return {
            code: item.toString(),
          };
        }),
        customerType: payload.customerType
          ? {
              code: payload.customerType.toString(),
            }
          : null,
        inventoryInterested: payload?.inventoryInterested
          ? payload.inventoryInterested?.map((item: any) => {
              return {
                code: item.toString(),
              };
            })
          : [],
        customerContacts: customerContacts?.map((item) => {
          return {
            name: item?.name || '',
            phone: item?.phone || '',
            email: item?.email || '',
            address: item?.address || '',
            relation: item?.relation || '',
            isMain: item?.isMain ? true : false,
          };
        }),
      };
      await API.patch(API_ENDPOINTS.customer.update, reqParams);
      return true;
    } catch (error: any) {
      dispatch({
        type: SHOW_MESSAGE,
        payload: {
          type: 'error',
          message: 'Thông báo',
          description: error?.message
            ? error?.message
            : 'Cập nhật khách hàng thất bại!',
        },
      });
      return false;
    }
  };
};

export const onDeleteCustomer = (customerCode: string) => {
  return async (dispatch: any) => {
    try {
      await API.delete(
        API_ENDPOINTS.customer.delete.replace('{customerCode}', customerCode),
      );
      return true;
    } catch (error: any) {
      const toastProps = {
        type: 'error',
        message: 'Thông báo',
        description: error?.message ?? 'Xóa khách hàng thất bại!',
      };
      dispatch({ type: SHOW_MESSAGE, payload: toastProps });
      return false;
    }
  };
};

export const onAddMultipleTags = (payload: any) => {
  return async (dispatch: any) => {
    try {
      const { customers, tags } = payload;
      const reqParams = {
        customers: customers,
        tags: tags
          ? tags?.map((key: string) => {
              return {
                code: key,
              };
            })
          : [],
      };
      await API.patch(API_ENDPOINTS.customer.add_tags, reqParams);
      return true;
    } catch (error: any) {
      dispatch({
        type: SHOW_MESSAGE,
        payload: {
          type: 'error',
          message: 'Thông báo',
          description: error?.message ? error?.message : 'Thêm tags thất bại!',
        },
      });
      return false;
    }
  };
};

export const onAddCustomerInventoryInterested = (payload: any) => {
  return async (dispatch: any) => {
    try {
      const reqParams = {
        customerCode: payload.customerCode,
        inventories: payload.inventories,
      };
      await API.post(
        API_ENDPOINTS.customer.add_inventories_interested,
        reqParams,
      );
      return true;
    } catch (error: any) {
      dispatch({
        type: SHOW_MESSAGE,
        payload: {
          type: 'error',
          message: 'Thông báo',
          description: error?.message
            ? error?.message
            : 'Thêm SP quan tâm thất bại!',
        },
      });
      return false;
    }
  };
};

export const onGetCustomerLogs = (payload: any) => {
  return async (dispatch: any) => {
    try {
      const types = payload?.types ? payload?.types : [];
      const reqParams = {
        page: payload?.page ?? 1,
        pageSize: payload?.pageSize ?? 10,
        customerCode: payload?.customerCode,
        types: Array.from(types)?.includes('') ? '' : types.toString(),
        fromDate: payload?.fromDate ?? '',
        toDate: payload?.toDate ?? '',
      };
      const res = await API.get(API_ENDPOINTS.customer.get_logs, {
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

export const onAddCustomerEmployeeInCharge = (payload: any) => {
  return async (dispatch: any) => {
    try {
      const employee = payload?.employee?.map((item: any) => {
        const codes = item.split(SPLIT_CHARACTER);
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
      const reqParams = {
        customers: payload.customers,
        employees: employee || [],
      };
      await API.post(API_ENDPOINTS.customer.add_staff_in_charge, reqParams);
      return true;
    } catch (error: any) {
      dispatch({
        type: SHOW_MESSAGE,
        payload: {
          type: 'error',
          message: 'Thông báo',
          description: error?.message
            ? error?.message
            : 'Thêm nhân viên chăm sóc thất bại!',
        },
      });
      return false;
    }
  };
};
export const onGetAllInterestedInventoriesByCustomer = (
  customerCode: string,
) => {
  return async (dispatch: any) => {
    try {
      const res = await API.get(
        API_ENDPOINTS.customer.get_all_interested_inventories.replace(
          '{customerCode}',
          customerCode,
        ),
      );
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

export const onDeleteCustomerInventories = (customerCode: string) => {
  return async (dispatch: any) => {
    try {
      await API.delete(
        API_ENDPOINTS.customer.delete_inventories_interested.replace(
          '{customerCode}',
          customerCode,
        ),
      );
      return true;
    } catch (error: any) {
      const toastProps = {
        type: 'error',
        message: 'Thông báo',
        description: error?.message ?? 'Xóa khách hàng thất bại!',
      };
      dispatch({ type: SHOW_MESSAGE, payload: toastProps });
      return false;
    }
  };
};

export const onUpdateCustomerStatus = (payload: any) => {
  return async (dispatch: any) => {
    try {
      const { code, status } = payload;
      const reqParams = {
        status: status
          ? {
              code: status,
            }
          : null,
        code: code,
      };
      await API.patch(API_ENDPOINTS.customer.update_customer_status, reqParams);
      return true;
    } catch (error: any) {
      dispatch({
        type: SHOW_MESSAGE,
        payload: {
          type: 'error',
          message: 'Thông báo',
          description: error?.message
            ? error?.message
            : 'Cập nhật trạng thái khách hàng thất bại!',
        },
      });
      return false;
    }
  };
};

export const onUploadCustomersFile = (
  file: any,
  onProgress?: (percent: number) => void,
) => {
  return async (dispatch: any) => {
    try {
      let lastPercent = 0;
      const formData = new FormData();
      formData.append('upload', file);
      formData.append('warehouseCode', 'KKH1-HT');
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
      const res = await API.post(
        API_ENDPOINTS.customer.upload_customer_file,
        formData,
        config,
      );
      return res?.data;
    } catch (error: any) {
      const toastProps = {
        type: 'error',
        message: 'Thông báo!',
        description: error?.message || 'Import file thất bại!',
      };
      dispatch({ type: SHOW_MESSAGE, payload: toastProps });
      return false;
    }
  };
};

export const onSubmitCustomerFile = () => {
  return async (dispatch: any) => {
    try {
      const config: any = {
        REQUEST_MUTED,
      };
      const res: any = await API.post(
        API_ENDPOINTS.customer.submit_file,
        config,
      );

      return res?.data?.data;
    } catch (error: any) {
      dispatch({
        type: SHOW_MESSAGE,
        payload: {
          type: 'error',
          message: 'Thông báo',
          description: error?.message || 'Import file thất bại!',
        },
      });
      return false;
    }
  };
};

export const onGetCustomerMerge = (payload: any) => {
  return async (dispatch: any) => {
    try {
      const reqParams = {
        page: payload.page,
        pageSize: payload.pageSize,
        searchText: payload.searchText,
        propertyCodeConditions: payload.propertyCodeConditions
          ? payload.propertyCodeConditions.toString()
          : [],
        formCode: 'BM2-HT',
      };
      const res = await API.get(API_ENDPOINTS.customer.get_customer_merge, {
        params: reqParams,
      });
      return res?.data?.data;
    } catch (_error) {
      return null;
    }
  };
};

export const onGetCustomerTableView = (payload: any) => {
  return async (dispatch: any) => {
    try {
      const reqParams = {
        page: payload.page,
        pageSize: payload.pageSize,
        customerCodes: payload.customerCode
          ? payload.customerCode.toString()
          : '',
        searchText: payload.searchText,
      };
      const res = await API.get(
        API_ENDPOINTS.customer.get_customer_table_view,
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

export const onUpdateCustomerInventoryInterested = (payload: any) => {
  return async (dispatch: any) => {
    try {
      const res = await API.post(
        API_ENDPOINTS.inventory.post_customer_interested,
        payload,
      );
      return true;
    } catch (error: any) {
      dispatch({
        type: SHOW_MESSAGE,
        payload: {
          type: 'error',
          message: 'Thông báo',
          description: error?.message
            ? error?.message
            : 'Thêm SP quan tâm thất bại!',
        },
      });
      return false;
    }
  };
};

export const onDownloadCustomers = async (payload: any) => {
  try {
    const status = payload.status ? payload.status : [];
    const staffInCharges = payload.staffInCharges ? payload.staffInCharges : [];
    const customerGroup = payload.customerGroup ? payload.customerGroup : [];
    const customerSource = payload.customerSource ? payload.customerSource : [];
    const createdBy = payload.createdBy ? payload.createdBy : [];
    const stickies = payload.stickies ? payload.stickies : [];
    const reqParams = {
      page: payload.page,
      pageSize: payload.pageSize,
      searchText: payload.searchText,
      staffInCharges: staffInCharges.toString(),
      status: Array.from(status)?.includes('') ? '' : status.toString(),
      customerGroup: Array.from(customerGroup)?.includes('')
        ? ''
        : customerGroup.toString(),
      customerSource: Array.from(customerSource)?.includes('')
        ? ''
        : customerSource.toString(),
      createdBy: Array.from(createdBy)?.includes('')
        ? ''
        : createdBy.toString(),
      tags: payload.tags ? payload.tags.toString() : null,
      province: payload.province ?? '',
      district: payload.district ?? '',
      wards: payload.wards ?? '',
      fromDateOfBirth: payload.fromDateOfBirth
        ? payload.fromDateOfBirth.toString()
        : '',
      toDateOfBirth: payload.toDateOfBirth
        ? payload.toDateOfBirth.toString()
        : '',
      fromBirthDay: payload.fromBirthDay ? payload.fromBirthDay.toString() : '',
      toBirthDay: payload.toBirthDay ? payload.toBirthDay.toString() : '',
      stickies: Array.from(stickies)?.includes('') ? '' : stickies.toString(),
      sortType: payload.sortType ? payload.sortType : '',
      isLoadMore: !!payload.isLoadMore,
      isSearchForMe: !!payload.isSearchForMe,
      isAlphabet: !!payload.isAlphabet,
      viewMode: !!payload.viewMode,
    };
    const res = await API.get(API_ENDPOINTS.customer.download_customers, {
      responseType: 'blob',
      params: reqParams,
    });
    return res;
  } catch (_error) {
    return false;
  }
};

export const onSubmitCustomerMerges = (payload: any) => {
  return async (dispatch: any) => {
    try {
      const reqParams = {
        customerCode: payload.customerCode,
        customerCodes: payload.customerCodes,
        propertyCustomers: payload.propertyCustomers,
      };
      const config: any = {
        REQUEST_MUTED,
      };
      return await API.post(
        API_ENDPOINTS.customer.submit_customer_merges,
        reqParams,
        config,
      );
    } catch (error: any) {
      dispatch({
        type: SHOW_MESSAGE,
        payload: {
          type: 'error',
          message: 'Thông báo',
          description: error?.message || 'Gộp khách hàng thất bại!',
        },
      });
      return false;
    }
  };
};

export const onChangeRankModeKanbanIndex = (payload: any) => {
  return async (dispatch: any) => {
    try {
      const { code, status, index } = payload;
      const reqParams = {
        currentCode: code,
        status: status
          ? {
              code: status,
            }
          : null,
        index: index,
      };
      const res: any = await API.patch(
        API_ENDPOINTS.customer.change_rank_mode_kanban,
        reqParams,
      );
      return res?.data?.data;
    } catch (error: any) {
      return false;
    }
  };
};

export const onGetCustomersInterested = (payload: any) => {
  return async (dispatch: any) => {
    try {
      const reqParams = {
        page: payload.page ?? 1,
        pageSize: payload.pageSize ?? 10,
        code: payload?.code,
        searchText: payload.searchText,
      };
      const res = await API.get(API_ENDPOINTS.customer.interested_search, {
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

export const onGetCustomersInventoryInterested = (payload: any) => {
  return async (dispatch: any) => {
    try {
      const status = payload.status ? payload.status : [];
      const inventoryWarehouseCode = payload.inventoryWarehouseCode
        ? payload.inventoryWarehouseCode
        : [];
      const approveStatus: Array<any> = payload.approveStatus
        ? payload.approveStatus
        : [];
      const reqParams = {
        page: payload.page ?? 1,
        pageSize: payload.pageSize ?? 10,
        searchText: payload.searchText,
        inventoryWarehouseCode: Array.from(inventoryWarehouseCode)?.includes('')
          ? ''
          : inventoryWarehouseCode.toString(),
        status: Array.from(status)?.includes('') ? '' : status.toString(),
        approveStatus: Array.from(approveStatus)?.includes('')
          ? ''
          : approveStatus.toString(),
        inventoryCode: payload?.inventoryCode,
        moduleType: payload?.moduleType,
        customerCode: payload?.customerCode,
        isLoadMore: !!payload?.isLoadMore,
        isAlphabet: !!payload?.isAlphabet,
        isViewMode: !!payload?.isViewMode,
      };
      const res = await API.get(
        API_ENDPOINTS.customer.get_interested_inventories,
        {
          params: reqParams,
        },
      );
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

export const onUpdateStickyCustomer = (payload: any) => {
  return async (dispatch: any) => {
    try {
      const reqParams = {
        code: payload.code,
        isSticky: payload.isSticky ? true : false,
      };
      await API.patch(API_ENDPOINTS.customer.update_sticky_task, reqParams);
      return true;
    } catch (error: any) {
      return false;
    }
  };
};

export const onGetCustomerKanbanByStatus = (payload: any) => {
  return async (dispatch: any) => {
    try {
      const status = payload.status ? payload.status : [];
      const staffInCharges = payload.staffInCharges
        ? payload.staffInCharges
        : [];
      const customerGroup = payload.customerGroup ? payload.customerGroup : [];
      const customerSource = payload.customerSource
        ? payload.customerSource
        : [];
      const createdBy = payload.createdBy ? payload.createdBy : [];
      const stickies = payload.stickies ? payload.stickies : [];
      const reqParams = {
        page: payload.page,
        pageSize: payload.pageSize,
        searchText: payload.searchText,
        staffInCharges: staffInCharges.toString(),
        status: Array.from(status)?.includes('') ? '' : status.toString(),
        customerGroup: Array.from(customerGroup)?.includes('')
          ? ''
          : customerGroup.toString(),
        customerSource: Array.from(customerSource)?.includes('')
          ? ''
          : customerSource.toString(),
        createdBy: Array.from(createdBy)?.includes('')
          ? ''
          : createdBy.toString(),
        tags: payload.tags ? payload.tags.toString() : null,
        province: payload.province ?? '',
        district: payload.district ?? '',
        wards: payload.wards ?? '',
        fromDateOfBirth: payload.fromDateOfBirth
          ? payload.fromDateOfBirth.toString()
          : '',
        toDateOfBirth: payload.toDateOfBirth
          ? payload.toDateOfBirth.toString()
          : '',
        fromBirthDay: payload.fromBirthDay
          ? payload.fromBirthDay.toString()
          : '',
        toBirthDay: payload.toBirthDay ? payload.toBirthDay.toString() : '',
        stickies: Array.from(stickies)?.includes('') ? '' : stickies.toString(),
        sortType: payload.sortType ?? '',
        isLoadMore: !!payload.isLoadMore,
        isSearchForMe: !!payload.isSearchForMe,
        isAlphabet: !!payload.isAlphabet,
        viewMode: !!payload.viewMode,
      };
      const res = await API.get(
        API_ENDPOINTS.customer.get_customer_kanban_by_status,
        {
          params: reqParams,
        },
      );
      return res?.data?.data;
    } catch (error: any) {
      return false;
    }
  };
};

export const onDownloadReviewFile = async (payload: any) => {
  try {
    const reqParams = {
      type: payload.type,
    };
    const res = await API.get(
      API_ENDPOINTS.customer.download_review_customer_file,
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

export const onGetCustomerAccess = (customerCode: string, p: string) => {
  return async (dispatch: any) => {
    try {
      const reqParams = {
        code: customerCode,
        p: p,
      };
      const config: any = {
        REQUEST_MUTED,
      };
      const res = await API.post(
        API_ENDPOINTS.customer.check_permission_email_task,
        reqParams,
        config,
      );
      return res?.data;
    } catch (error: any) {
      return error?.response?.data;
    }
  };
};

export const onCheckCustomerAccess = (payload: {
  code: string;
  shopId: string;
}) => {
  return async (dispatch: any) => {
    try {
      const reqParams = {
        code: payload?.code,
        shopId: payload?.shopId,
      };
      const config: any = {
        REQUEST_MUTED,
      };
      const res = await API.post(
        API_ENDPOINTS.customer.check_customer_access,
        reqParams,
        config,
      );
      return res?.data;
    } catch (error: any) {
      return error?.response?.data;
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
      const res = await API.get(API_ENDPOINTS.customer.review_customer_file, {
        params: reqParams,
      });
      return res?.data?.data;
    } catch (_error) {
      return false;
    }
  };
};

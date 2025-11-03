import { Form, Menu, Tooltip } from 'antd';
import { useEffect, useState } from 'react';
import { AiOutlineEllipsis } from 'react-icons/ai';
import { useIntl } from 'react-intl';
import { useDispatch, useSelector } from 'react-redux';
import { AppState } from '@auth0/auth0-react';

import AppControlAction from 'components/atoms/AppControlAction';
import ObjectHelper from 'utils/ObjectHelper';
import AppTitleLable from 'components/atoms/AppTitleLable';
import { loadState, saveState } from 'utils/LocalStore';
import { addLeadingZeros } from 'utils/FormUtils';
import { ActionType, DraftStrings } from 'shared/constants/AppVariables';
import { pageSize } from 'shared/constants/AppConst';
import {
  onDeleteInventory,
  onGetInventoriesByAdvanceFilter,
  onSendApprovalInventory,
} from 'redux/actions/Inventory';
import IntlMessages from '@crema/utility/IntlMessages';
import { InventoriesPermission } from 'shared/constants/AppPermission';
import { InventoriesAction } from 'shared/constants/AppActions';
import { CheckEqualObjectArr } from 'utils/ArrayHelper';
import AppPopover from 'components/atoms/AppPopover';
import AppText from 'components/atoms/AppText';
import { AppModalProps } from 'components/molecules/AppModalV3';
import AppParagraph from 'components/atoms/AppPharagraph';
import { SHOW_MESSAGE } from 'types/actions/Common.action';

import InventoryViewDetail from '../InventoryViewDetail';
import InventoriesRejectApprove from '../InventoriesRejectApprove';
import { getOptionsMetadata, renderColFromMetadata } from './InventoriesRender';
import { InventoryApprovalType } from './types';
import InventoriesSendApprove from '../InventoriesSendApprove';
import InventoriesChangeReviewer from '../InventoriesChangeReviewer';
import useViewportHeight from 'hook/useViewportHeight';

const useInventoriesPanel = (
  isRefreshChild: boolean,
  warehouseRecord: any,
  setIsRefresh: (boolean) => void,
) => {
  const { identifyEmployee, menuPermissions } = useSelector<
    AppState,
    AppState['auth']
  >(({ auth }) => auth);
  const permission = menuPermissions['products'];
  const { messages } = useIntl();
  const dispatch = useDispatch();
  const viewPort = useViewportHeight();
  const [form] = Form.useForm();
  const [total, setTotal] = useState(0);
  const [isLoading, setIsLoading] = useState(false);
  const [currentPage, setCurrentPage] = useState(1);
  const [addInventoryInfo, setAddInventoryInfo] = useState({});
  const [isOpenInventoryModal, setIsOpenInventoryModal] = useState(false);
  const [isSearchAll, setIsSearchAll] = useState(true);
  const [searchParams, setSearchParams] = useState<{
    page: number;
    pageSize: number;
    searchText?: string;
    inventoryWarehouseCode?: string;
    status?: string;
  }>({
    page: 1,
    pageSize: pageSize.DEFAULT,
    searchText: '',
    inventoryWarehouseCode: '',
    status: '',
  });
  const [modalProps, setModalProps] = useState<AppModalProps>({});

  const defaultLeftColumns = [
    {
      title: 'STT',
      dataIndex: 'index',
      width: 80,
      fixed: 'left',
      isSystem: true,
      align: 'center',
    },
    {
      title: messages['common.code'] as string,
      width: 120,
      dataIndex: 'code',
      key: 'code',
      fixed: 'left',
      isSystem: true,
      render: (_: any, record: any) => {
        return (
          <Tooltip title={record?.code}>
            <AppText ellipsis>{record?.code}</AppText>
          </Tooltip>
        );
      },
    },
    {
      title: 'Tên SP',
      width: 300,
      dataIndex: 'name',
      key: 'name',
      ellipsis: {
        showTitle: false,
      },
      fixed: 'left',
      isSystem: true,
      render: (_: any, record: any) => {
        return (
          <Tooltip title={record?.name}>
            <div className="ellipsis-text">{record?.name}</div>
          </Tooltip>
        );
      },
    },
  ];

  const defaultRightColumns = [
    {
      title: 'Thao tác',
      key: 'action',
      width: 120,
      fixed: 'right',
      align: 'center',
      render: (_: any, record: any) => {
        const waitingForApprove: boolean = record?.approveStatus?.code === '2';
        const actionsEnable: Array<string> = record?.actionsEnable || [];
        const content = (
          <div style={{ display: 'flex' }}>
            <Menu
              className="popover-menu"
              onDoubleClick={(e) => e.stopPropagation()}
              onClick={(e) => {
                e.domEvent.stopPropagation();
                handleAction(e.key, record);
              }}
            >
              {permission?.includes(InventoriesPermission.VIEW_DETAIL) && (
                <Menu.Item
                  key={InventoriesAction.VIEW_DETAIL}
                  disabled={
                    !actionsEnable?.includes(InventoriesAction.VIEW_DETAIL)
                  }
                >
                  <AppControlAction variant="view" />
                  <IntlMessages id="common.viewDetail" />
                </Menu.Item>
              )}
              {permission?.includes(InventoriesPermission.EDIT) && (
                <Menu.Item
                  key={InventoriesAction.EDIT}
                  disabled={!actionsEnable?.includes(InventoriesAction.EDIT)}
                >
                  <AppControlAction variant="edit" />
                  <IntlMessages id="common.edit" />
                </Menu.Item>
              )}
              {permission?.includes(InventoriesPermission.DELETE) && (
                <Menu.Item
                  key={InventoriesAction.DELETE}
                  disabled={!actionsEnable?.includes(InventoriesAction.DELETE)}
                >
                  <AppControlAction variant="delete" />
                  <IntlMessages id="common.delete" />
                </Menu.Item>
              )}
              {permission?.includes(InventoriesPermission.SEND_APPROVAL) &&
                !waitingForApprove && (
                  <Menu.Item
                    key={InventoriesAction.SEND_APPROVE}
                    disabled={
                      !actionsEnable?.includes(InventoriesAction.SEND_APPROVE)
                    }
                  >
                    <AppControlAction variant="send-approval" />
                    <IntlMessages id="common.approval" />
                  </Menu.Item>
                )}
              {permission?.includes(InventoriesPermission.SEND_APPROVAL) &&
                waitingForApprove && (
                  <Menu.Item
                    key={InventoriesAction.CHANGE_REVIEWER}
                    disabled={
                      !actionsEnable?.includes(InventoriesAction.SEND_APPROVE)
                    }
                  >
                    <AppControlAction variant="send-approval" />
                    <IntlMessages id="common.changeReviewer" />
                  </Menu.Item>
                )}
              {permission?.includes(InventoriesPermission.APPROVE) && (
                <Menu.Item
                  key={InventoriesAction.APPROVAL}
                  disabled={
                    !actionsEnable?.includes(InventoriesAction.APPROVAL)
                  }
                >
                  <AppControlAction variant="check-circle" />
                  <IntlMessages id="common.approve" />
                </Menu.Item>
              )}

              {permission?.includes(InventoriesPermission.APPROVE) && (
                <Menu.Item
                  key={InventoriesAction.REJECT}
                  disabled={!actionsEnable?.includes(InventoriesAction.REJECT)}
                >
                  <AppControlAction variant="close-circle" />
                  <IntlMessages id="common.rejectApproval" />
                </Menu.Item>
              )}
              {permission?.includes(InventoriesPermission.ADD_TO_CART) && (
                <Menu.Item
                  key={InventoriesAction.ADD_TO_CART}
                  disabled={
                    !actionsEnable?.includes(InventoriesAction.ADD_TO_CART)
                  }
                >
                  <AppControlAction variant="add-to-cart" />
                  <IntlMessages id="common.addToCart" />
                </Menu.Item>
              )}
            </Menu>
          </div>
        );
        return (
          <AppPopover content={content} placement="topLeft">
            <AiOutlineEllipsis
              onClick={(e) => e.stopPropagation()}
              style={{ cursor: 'pointer', fontSize: '22px' }}
            />
          </AppPopover>
        );
      },
    },
  ];
  const [allColumns, setAllColumns] = useState<Array<any>>([]);

  const [currentSelectedRows, setCurrentSelectedRows] = useState<Array<any>>(
    [],
  );
  const [formCode, setFormCode] = useState('');
  const [metadata, setMetadata] = useState<Array<any>>([]);
  const [dataSource, setDataSource] = useState<Array<any>>([]);
  const [inventoriesDataSource, setInventoriesDataSource] = useState<
    Array<any> | undefined
  >(undefined);
  const [inventoriesColumns, setInventoriesColumns] =
    useState<Array<any>>(defaultLeftColumns);

  const handleChangeModalProps = (value: AppModalProps): void => {
    setModalProps((prev) => ({ ...prev, ...value }));
  };

  const hanleSetAllColumns = () => {
    let allColumns: Array<any> = [...defaultLeftColumns];
    metadata
      ?.filter((item: any) => item.isSortable)
      ?.map((item: any, index: number) => {
        const col = renderColFromMetadata(item);
        allColumns.push(col);
      });
    allColumns = [...allColumns, ...defaultRightColumns];
    setAllColumns(allColumns);
  };

  const handleSetInventoriesColumns = (options: Array<any>) => {
    let inventoriesColumns: Array<any> = [...defaultLeftColumns];
    options
      ?.filter((item: any) => item.isSortable)
      ?.map((item: any) => {
        const col = renderColFromMetadata(item);
        inventoriesColumns.push(col);
      });
    inventoriesColumns = [...inventoriesColumns, ...defaultRightColumns];
    setInventoriesColumns(inventoriesColumns);
  };

  const handleRenderColumns = async (
    metadata: Array<any>,
    formCode: string,
  ) => {
    if (!identifyEmployee || !formCode) return;
    setMetadata(metadata);
    setFormCode(formCode);
    const metaOptions: Array<any> = getOptionsMetadata(metadata) || [];
    let configOptions: any = loadState('configOptions') ?? {};
    let currIdentify: any = configOptions[identifyEmployee] ?? {};
    const currMeta = currIdentify[formCode]?.meta ?? [];
    const isValid: boolean = CheckEqualObjectArr(metaOptions, currMeta);
    const currOptions: Array<any> = currIdentify[formCode]?.options ?? [];
    const currDataSource: Array<any> = currIdentify[formCode]?.dataSource || [];
    const options = currOptions?.length && isValid ? currOptions : metaOptions;
    const dataSource =
      currDataSource?.length && isValid ? currDataSource : metaOptions;
    currIdentify = {
      ...currIdentify,
      [formCode]: {
        options: options,
        dataSource: dataSource,
        meta: isValid ? currMeta : metaOptions,
      },
    };
    configOptions = {
      ...configOptions,
      [identifyEmployee]: currIdentify,
    };

    setDataSource(dataSource);
    setCurrentSelectedRows(options);
    handleSetInventoriesColumns(options);
    saveState('configOptions', configOptions);
  };

  useEffect(() => {
    if (warehouseRecord) {
      setSearchParams({
        page: 1,
        pageSize: pageSize.DEFAULT,
        inventoryWarehouseCode: warehouseRecord?.code,
      });
    }
  }, [warehouseRecord]);

  useEffect(() => {
    const fetchInventories = async () => {
      if (!warehouseRecord?.code) return;
      const isSearchAll = ObjectHelper.isEmpty(searchParams, [
        'page',
        'pageSize',
        'inventoryWarehouseCode',
      ]);
      setIsSearchAll(isSearchAll);
      setIsLoading(true);
      const newSearchParams = {
        ...searchParams,
        inventoryWarehouseCode: warehouseRecord?.code,
      };
      const res: any = await dispatch(
        onGetInventoriesByAdvanceFilter(newSearchParams),
      );
      const elements: Array<any> = res?.elements || [];
      const inventoriesDataSource: any = [];
      const current = res?.currentPage ?? 1;
      elements?.forEach((item: any, index: number) => {
        const page = (current - 1) * pageSize.DEFAULT + index + 1;
        const inventoryDetailMap = item?.inventoryDetailMap || [];
        inventoriesDataSource?.push({
          ...item,
          index: addLeadingZeros(
            page,
            page.toString().length + (1 - page.toString().length),
          ),
          id: item?.id,
          code: item?.code,
          key: item?.code ? item?.code : index,
          name: item?.name,
          description: item?.description,
          createdBy: item?.createdBy?.name,
          ...inventoryDetailMap,
        });
      });
      const metadata: Array<any> = res?.metadata || [];
      const formCode = res?.formCode || '';
      await handleRenderColumns(metadata, formCode);
      setInventoriesDataSource(inventoriesDataSource);
      setCurrentPage(res?.currentPage || 1);
      setTotal(res?.total || 0);
      setIsLoading(false);
    };
    fetchInventories();
  }, [searchParams, isRefreshChild]);

  useEffect(() => {
    if (formCode) hanleSetAllColumns();
  }, [formCode]);

  const handleAction = (key: string, record?: any) => {
    switch (key) {
      case InventoriesAction.VIEW_DETAIL: {
        // View inventory detail
        if (permission?.includes(InventoriesPermission.VIEW_DETAIL)) {
          setModalProps({
            open: true,
            title: (
              <AppTitleLable
                title={'common.inventoryInfo'}
                recordTitle={record?.code}
              />
            ),
            children: <InventoryViewDetail inventoryRecord={record} />,
            okText: <IntlMessages id="common.close" />,
            cancelText: '',
            onOk: () => {
              setModalProps((prev) => ({ ...prev, open: false }));
            },
            onClosable: () => {
              setModalProps((prev) => ({ ...prev, open: false }));
            },
            // width: 1200,
            isFullScreen: true,
            styles: {
              body: {
                overflow: 'hidden',
                height: `${viewPort - 144}px`,
              },
            },
          });
        } else {
          const toastProps = {
            type: 'error',
            message: 'Thông báo',
            description: 'Bạn không có quyền xem nội dung này.',
          };
          dispatch({ type: SHOW_MESSAGE, payload: toastProps });
        }
        break;
      }
      case InventoriesAction.ADD: {
        // Add inventory
        const draftData = loadState(DraftStrings.inventory);
        const inventoryData = {
          inventoryWarehouse: warehouseRecord,
        };
        const sameWarehouse =
          warehouseRecord?.code === draftData?.inventoryWarehouse?.code;
        const hasFieldChange =
          draftData?.hasFieldChange && sameWarehouse ? true : false;
        const info = {
          draftString: DraftStrings.inventory,
          type: ActionType.ADD,
          action: () => {
            setIsOpenInventoryModal(false);
            handleChangeSearchParam({
              page: 1,
            });
            setIsRefresh((pre) => !pre);
          },
          record: null,
        };
        if (hasFieldChange) {
          setModalProps({
            open: true,
            title: 'Thông báo',
            children: (
              <>
                <AppParagraph>
                  {'Đã có dữ liệu trước đó, bạn có muốn sử dụng lại không?'}
                </AppParagraph>
              </>
            ),
            okText: 'Đồng ý',
            onOk: async () => {
              info.record = draftData;
              saveState(DraftStrings.inventory, draftData);
              setAddInventoryInfo(info);
              setIsOpenInventoryModal(true);
              setModalProps((prev) => ({ ...prev, open: false }));
            },
            cancelText: 'Không',
            onCancel: () => {
              info.record = inventoryData;
              saveState(DraftStrings.inventory, {
                ...inventoryData,
                hasFieldChange: false,
              });
              setAddInventoryInfo(info);
              setIsOpenInventoryModal(true);
              setModalProps((prev) => ({ ...prev, open: false }));
            },
            onClosable: () => {
              setModalProps((prev) => ({ ...prev, open: false }));
            },
            width: 480,
          });
        } else {
          info.record = inventoryData;
          saveState(DraftStrings.inventory, inventoryData);
          setAddInventoryInfo(info);
          setIsOpenInventoryModal(true);
        }
        break;
      }
      case InventoriesAction.EDIT: {
        // Edit inventory
        const data = {
          inventoryWarehouse: warehouseRecord,
          ...record,
        };
        const info = {
          draftString: DraftStrings.inventoryEdit,
          type: ActionType.EDIT,
          action: () => {
            setIsOpenInventoryModal(false);
            handleChangeSearchParam({
              ...searchParams,
            });
            setIsRefresh((pre) => !pre);
          },
          record: data,
        };
        setAddInventoryInfo(info);
        saveState(DraftStrings.inventoryEdit, data);
        setIsOpenInventoryModal(true);
        break;
      }
      case InventoriesAction.DELETE: {
        // Delete inventory
        setModalProps({
          open: true,
          title: messages['common.submit'] as string,
          children: (
            <AppParagraph>
              Bạn có chắc chắn muốn xóa sản phẩm{' '}
              <strong>{`${record?.code} - ${record?.name} `}</strong>
              không?
            </AppParagraph>
          ),
          okText: messages['common.agree'] as string,
          cancelText: messages['common.cancel'] as string,
          onOk: async () => {
            setModalProps((prev) => ({ ...prev, confirmLoading: true }));
            await dispatch(onDeleteInventory(record?.code));
            setModalProps((prev) => ({
              ...prev,
              open: false,
              confirmLoading: false,
            }));
            handleChangeSearchParam({
              page: 1,
            });
            setIsRefresh((pre) => !pre);
          },
          onCancel: () => {
            setModalProps((prev) => ({ ...prev, open: false }));
          },
          onClosable: () => {
            setModalProps((prev) => ({ ...prev, open: false }));
          },
          width: 480,
          isFullScreen: false,
        });
        break;
      }
      case InventoriesAction.SEND_APPROVE: {
        setModalProps({
          open: true,
          title: messages['common.submit'] as string,
          children: (
            <InventoriesSendApprove
              record={record}
              form={form}
              handleChangeModalProps={handleChangeModalProps}
            />
          ),
          onCancel: () => {
            setModalProps((prev) => ({ ...prev, open: false }));
          },
          onClosable: () => {
            setModalProps((prev) => ({ ...prev, open: false }));
          },
          onOk: async () => {
            const formData = form.getFieldsValue();
            handleChangeModalProps({ confirmLoading: true });
            const reqParams = {
              code: record?.code,
              status: InventoryApprovalType.SEND_APPROVAL,
              employeeCode: formData?.employeeCode,
            };
            await dispatch(onSendApprovalInventory(reqParams));
            handleChangeModalProps({ confirmLoading: false, open: false });
            // Ngày 27/9: Chuyển từ refresh về trang 1 sang giữ ở trang hiện tại
            handleChangeSearchParam({
              ...searchParams,
            });
          },
          okText: messages['common.agree'] as string,
          cancelText: messages['common.cancel'] as string,
        });
        break;
      }
      case InventoriesAction.CHANGE_REVIEWER: {
        console.log('CHANGE_REVIEWER');
        setModalProps({
          open: true,
          title: messages['common.submit'] as string,
          children: (
            <InventoriesChangeReviewer
              record={record}
              form={form}
              handleChangeModalProps={handleChangeModalProps}
            />
          ),
          onCancel: () => {
            setModalProps((prev) => ({ ...prev, open: false }));
          },
          onClosable: () => {
            setModalProps((prev) => ({ ...prev, open: false }));
          },
          onOk: async () => {
            const formData = form.getFieldsValue();
            console.log('formData', formData);
            handleChangeModalProps({ confirmLoading: true });
            const reqParams = {
              code: record?.code,
              status: InventoryApprovalType.SEND_APPROVAL,
              employeeCode: formData?.employeeCode,
            };
            await dispatch(onSendApprovalInventory(reqParams));
            handleChangeModalProps({ confirmLoading: false, open: false });
            handleChangeSearchParam({
              ...searchParams,
            });
          },
          okText: messages['common.agree'] as string,
          cancelText: messages['common.cancel'] as string,
        });
        break;
      }
      case InventoriesAction.APPROVAL: {
        setModalProps({
          open: true,
          title: messages['common.submit'] as string,
          children: (
            <AppParagraph>
              Bạn có chắc chắn muốn duyệt sản phẩm
              <strong>{` ${record?.productCode} ${record?.name ? ' - ' + record?.name : ''} `}</strong>
              không?
            </AppParagraph>
          ),
          onCancel: () => {
            setModalProps((prev) => ({ ...prev, open: false }));
          },
          onClosable: () => {
            setModalProps((prev) => ({ ...prev, open: false }));
          },
          onOk: async () => {
            handleChangeModalProps({ confirmLoading: true });
            const reqParams = {
              code: record?.code,
              status: InventoryApprovalType.APPROVE,
            };
            await dispatch(onSendApprovalInventory(reqParams));
            handleChangeSearchParam({
              ...searchParams,
            });
            handleChangeModalProps({ confirmLoading: false, open: false });
            // setIsRefresh((pre) => !pre);
          },
          okText: messages['common.agree'] as string,
          cancelText: messages['common.cancel'] as string,
        });
        break;
      }
      case InventoriesAction.REJECT: {
        setModalProps({
          open: true,
          title: messages['common.submit'] as string,
          children: (
            <InventoriesRejectApprove
              form={form}
              record={record}
              handleChangeModalProps={handleChangeModalProps}
            />
          ),
          onCancel: () => {
            setModalProps((prev) => ({ ...prev, open: false }));
            form.resetFields();
          },
          onClosable: () => {
            setModalProps((prev) => ({ ...prev, open: false }));
            form.resetFields();
          },
          onOk: async () => {
            handleChangeModalProps({ confirmLoading: true });
            const { reason } = form.getFieldsValue();
            const reqParams = {
              code: record?.code,
              status: InventoryApprovalType.REJECT,
              reason: reason,
            };
            await dispatch(onSendApprovalInventory(reqParams));
            // Ngày 27/9: Chuyển từ refresh về trang 1 sang giữ ở trang hiện tại
            handleChangeSearchParam({
              ...searchParams,
            });
            handleChangeModalProps({ confirmLoading: true, open: false });
            form.resetFields();
            // setIsRefresh((pre) => !pre);
          },
          okText: messages['common.agree'] as string,
          cancelText: messages['common.cancel'] as string,
          disabled: true,
        });
        break;
      }
      case InventoriesAction.ADD_TO_CART: {
        setModalProps({
          open: true,
          title: messages['common.submit'] as string,
          children: (
            <AppParagraph>
              Bạn có chắc chắn muốn thêm sản phẩm{' '}
              <strong>{` ${record?.productCode} ${record?.name ? ' - ' + record?.name : ''} `}</strong>
              vào giỏ hàng không?
            </AppParagraph>
          ),
          onCancel: () => {
            setModalProps((prev) => ({ ...prev, open: false }));
            form.resetFields();
          },
          onClosable: () => {
            setModalProps((prev) => ({ ...prev, open: false }));
            form.resetFields();
          },
          onOk: async () => {
            handleChangeModalProps({ confirmLoading: true });
            const reqParams = {
              code: record?.code,
              status: InventoryApprovalType.IN_CART,
            };
            await dispatch(onSendApprovalInventory(reqParams));
            // Ngày 27/9: Chuyển từ refresh về trang 1 sang giữ ở trang hiện tại
            handleChangeSearchParam({
              ...searchParams,
            });
            handleChangeModalProps({ confirmLoading: true, open: false });
            form.resetFields();
          },
          okText: messages['common.agree'] as string,
          cancelText: messages['common.cancel'] as string,
          disabled: false,
        });
        break;
      }

      default: {
        break;
      }
    }
  };

  const handleChangeSearchParam = (values: any) => {
    const isSearchAll = ObjectHelper.isEmpty(searchParams, [
      'page',
      'pageSize',
      'inventoryWarehouseCode',
    ]);
    setIsSearchAll(isSearchAll);
    setSearchParams({
      ...searchParams,
      ...values,
    });
  };

  const handleDoubleClickRow = (record: any) => {
    handleAction(InventoriesAction.VIEW_DETAIL, record);
  };
  return {
    total,
    inventoriesColumns,
    setInventoriesColumns,
    isLoading,
    inventoriesDataSource,
    handleChangeSearchParam,
    currentPage,
    setCurrentPage,

    modalProps,

    addInventoryInfo,
    isOpenInventoryModal,
    setIsOpenInventoryModal,

    isSearchAll,
    allColumns,
    defaultRightColumns,
    currentSelectedRows,
    setCurrentSelectedRows,
    formCode,
    dataSource,
    setDataSource,
    handleAction,
    handleDoubleClickRow,
  };
};
export default useInventoriesPanel;

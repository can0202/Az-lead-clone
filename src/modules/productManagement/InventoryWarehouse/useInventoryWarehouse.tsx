import { useCallback, useEffect, useState } from 'react';
import { Menu, Tooltip } from 'antd';
import { AiOutlineEllipsis } from 'react-icons/ai';
import { useDispatch } from 'react-redux';

import {
  onDeleteInventoryWarehouse,
  onGetInventoryWarehouseDetailByCode,
  onSearchInventoryWarehouse,
} from 'redux/actions/InventoryWarehouse';
import {
  createInventoryDataSource,
  loadState,
  removeState,
  saveState,
} from 'utils/LocalStore';
import { ActionType, DraftStrings } from 'shared/constants/AppVariables';
import { pageSize } from 'shared/constants/AppConst';
import { addLeadingZeros } from 'utils/FormUtils';
import IntlMessages from '@crema/utility/IntlMessages';
import AppTag from 'components/atoms/AppTag';
import AppControlAction from 'components/atoms/AppControlAction';
import { WarehousePermission } from 'shared/constants/AppPermission';
import { WarehouseAction } from 'shared/constants/AppActions';
import AppText from 'components/atoms/AppText';
import { getDateTimeString } from 'utils/DateHelper';
import AppPopover from 'components/atoms/AppPopover';
import AppParagraph from 'components/atoms/AppPharagraph';
import { SHOW_MESSAGE } from 'types/actions/Common.action';
import { AppModalProps } from 'components/molecules/AppModalV3';
import ObjectHelper from 'utils/ObjectHelper';

const useInventoryWarehouse = (permission: Array<string>) => {
  const features: Array<string> = [
    WarehousePermission.VIEW_DETAIL,
    WarehousePermission.ADD_INVENTORIES,
    WarehousePermission.EDIT,
    WarehousePermission.IMPORT,
    WarehousePermission.DELETE,
  ];
  const showAcction = permission?.some((i) => features.includes(i));
  const [dataSource, setDataSource] = useState<Array<any> | undefined>(
    undefined,
  );
  const [currentRecord, setCurrenRecord] = useState<any>(undefined);
  const [isRefreshChild, setIsRefreshChild] = useState(false);
  const [currentPage, setCurrentPage] = useState(1);
  const [total, setTotal] = useState(0);
  const [loading, setLoading] = useState(false);
  // const [isOpen, setIsOpen] = useState(false);
  const [isRefresh, setIsRefresh] = useState(false);

  const [searchParams, setSearchParams] = useState({
    page: currentPage,
    pageSize: pageSize.DEFAULT,
    searchText: '',
    formCode: '',
    status: '',
    isSearchForMe: true,
  });

  const [emptyParams, setEmptyParams] = useState(true);

  const [modalProps, setModalProps] = useState<AppModalProps>();

  const [modalInformation, setModalInformation] = useState<{
    draftString: string;
    type: string;
    action: () => void;
    record: any;
  }>({
    draftString: '',
    type: '',
    action: () => {},
    record: null,
  });
  // Inventory Table Modal
  const [isOpenInventoryWarehouseModal, setIsOpenInventoryWarehouseModal] =
    useState(false);
  // Add Inventory Modal
  const [isOpenInventoryModal, setIsOpenInventoryModal] = useState(false);
  const [isOpenImportInventoryModal, setIsOpenImportInventoryModal] =
    useState(false);

  const dispatch = useDispatch();

  const initialColumns: any = [
    {
      title: 'STT',
      dataIndex: 'index',
      width: 60,
      align: 'center',
      fixed: 'left',
    },
    {
      title: <IntlMessages id="common.code" />,
      width: 110,
      dataIndex: 'code',
      key: 'code',
      fixed: 'left',
      render: (_: any, record: any) => {
        return (
          <Tooltip title={record?.code}>
            <AppText ellipsis>{record?.code}</AppText>
          </Tooltip>
        );
      },
    },
    {
      title: <IntlMessages id="common.name" />,
      width: 150,
      dataIndex: 'name',
      key: 'name',
      fixed: 'left',
      render: (_: any, record: any) => {
        return (
          <Tooltip title={record?.name}>
            <AppText ellipsis>{record?.name}</AppText>
          </Tooltip>
        );
      },
    },
    {
      title: <IntlMessages id="common.form" />,
      dataIndex: 'form',
      key: 'form',
      width: 250,
      ellipsis: {
        showTitle: false,
      },
      render: (_: any, record: any) => {
        return (
          <Tooltip title={record?.form?.name}>
            <AppText ellipsis>{record?.form?.name}</AppText>
          </Tooltip>
        );
      },
    },
    {
      title: <IntlMessages id="common.numberOfProduct" />,
      dataIndex: 'count',
      key: 'count',
      width: 120,
      ellipsis: {
        showTitle: false,
      },
      render: (_: any, record: any) => {
        return (
          <Tooltip title={record?.count}>
            <AppText ellipsis>{record?.count ?? 0}</AppText>
          </Tooltip>
        );
      },
    },
    {
      title: <IntlMessages id="common.creator" />,
      dataIndex: 'creator',
      key: '5',
      width: 150,
      ellipsis: {
        showTitle: false,
      },
      render: (_: any, record: any) => {
        return (
          <Tooltip title={record?.createdBy?.name ?? record?.createdBy?.phone}>
            <AppText ellipsis>
              {record?.createdBy?.name ?? record?.createdBy?.phone}
            </AppText>
          </Tooltip>
        );
      },
    },
    {
      title: <IntlMessages id="common.createdDate" />,
      dataIndex: 'createdDate',
      key: '6',
      width: 150,
      ellipsis: {
        showTitle: false,
      },
      render: (_: any, record: any) => {
        return (
          <Tooltip title={record?.createdDate ?? ''}>
            <AppText ellipsis>{getDateTimeString(record?.createdDate)}</AppText>
          </Tooltip>
        );
      },
    },
    {
      title: <IntlMessages id="common.status" />,
      dataIndex: 'status',
      key: 'status',
      width: 150,
      render: (text, record) => {
        return (
          <AppTag
            title={record?.usedStatus?.name ?? 'Trống'}
            color={`${record?.usedStatus?.color}`}
          />
        );
      },
    },
    {
      title: 'Thao tác',
      key: 'action',
      width: 100,
      align: 'center',
      render: (_: any, record: any) => {
        const content = (
          <div>
            <Menu
              className="popover-menu"
              onClick={(e) => {
                e.domEvent.stopPropagation();
                handleAction(e.key, record);
              }}
              onDoubleClick={(e) => e.stopPropagation()}
            >
              {permission?.includes(WarehousePermission.VIEW_DETAIL) && (
                <Menu.Item key={WarehouseAction.VIEW_DETAIL}>
                  <AppControlAction variant="view" />
                  <IntlMessages id="common.viewDetail" />
                </Menu.Item>
              )}
              {permission?.includes(WarehousePermission.ADD_INVENTORIES) && (
                <Menu.Item key={WarehouseAction.ADD_INVENTORIES}>
                  <AppControlAction variant="add" />
                  <IntlMessages id="common.addInventory" />
                </Menu.Item>
              )}
              {permission?.includes(WarehousePermission.IMPORT) && (
                <Menu.Item key={WarehouseAction.IMPORT}>
                  <AppControlAction variant="downloadUp" />
                  <IntlMessages id="common.importInventory" />
                </Menu.Item>
              )}
              {permission?.includes(WarehousePermission.EDIT) && (
                <Menu.Item
                  key={WarehouseAction.EDIT}
                  disabled={record?.usedStatus?.code === '2'}
                >
                  <AppControlAction variant="edit" />
                  <IntlMessages id="common.edit" />
                </Menu.Item>
              )}
              {permission?.includes(WarehousePermission.DELETE) && (
                <Menu.Item
                  key={WarehouseAction.DELETE}
                  disabled={record?.usedStatus?.code === '2'}
                >
                  <AppControlAction variant="delete" />
                  <IntlMessages id="common.delete" />
                </Menu.Item>
              )}
            </Menu>
          </div>
        );

        return showAcction ? (
          <AppPopover content={content} placement="topLeft">
            <AiOutlineEllipsis
              onClick={(e) => e.stopPropagation()}
              style={{ cursor: 'pointer', fontSize: '22px' }}
            />
          </AppPopover>
        ) : null;
      },
      fixed: 'right',
    },
  ];

  const [columns, setColumns] = useState<any>(initialColumns);

  useEffect(() => {
    const fetchInventoryWarehouses = async () => {
      setLoading(true);
      const isSearchAll = ObjectHelper.isEmpty(searchParams, [
        'page',
        'pageSize',
      ]);
      setEmptyParams(isSearchAll);
      const res: any = await dispatch(onSearchInventoryWarehouse(searchParams));
      const elements = res?.elements ?? [];
      const dataSource: any = [];
      const current = res?.currentPage ?? 1;
      elements.forEach((item: any, index: number) => {
        const page = (current - 1) * pageSize.DEFAULT + index + 1;
        dataSource.push({
          ...item,
          index: addLeadingZeros(
            page,
            page.toString().length + (1 - page.toString().length),
          ),
          key: item?.code ? item?.code : index,
        });
      });
      setCurrentPage(res?.currentPage ?? 1);
      setDataSource(dataSource);
      setColumns(initialColumns);
      setTotal(res?.total ?? 0);
      if (res?.total === 0) {
        setCurrenRecord(null);
      }
      setLoading(false);
    };
    fetchInventoryWarehouses();
  }, [searchParams, isRefresh]);

  const handleCreateWarehouse = useCallback(async () => {
    const info = {
      draftString: DraftStrings.inventoryWarehouse,
      type: ActionType.ADD,
      action: () => {
        setIsOpenInventoryWarehouseModal(false);
        setIsRefresh((pre) => !pre);
        handleChangeSearchParams({
          ...searchParams,
          page: 1,
        });
      },
      record: null,
    };
    setModalInformation(info);
    setIsOpenInventoryWarehouseModal(true);
  }, [searchParams]);

  const handleAction = useCallback(
    async (key: any, record: any) => {
      switch (key) {
        case WarehouseAction.VIEW_DETAIL: {
          // View Detail Inventory Warehouse

          if (permission?.includes(WarehousePermission.VIEW_DETAIL)) {
            const code = record?.code;
            const res: any = await dispatch(
              onGetInventoryWarehouseDetailByCode(code),
            );
            const info = {
              draftString: DraftStrings.inventoryWarehouse,
              type: ActionType.VIEW,
              action: () => {
                setIsOpenInventoryWarehouseModal(false);
              },
              record: res,
            };
            setModalInformation(info);
            setIsOpenInventoryWarehouseModal(true);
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
        case WarehouseAction.ADD_INVENTORIES:
          // Add inventory
          const draftData = loadState(DraftStrings.inventory);
          const sameWarehouse =
            record?.code === draftData?.inventoryWarehouse?.code;
          const inventoryData = {
            inventoryWarehouse: record,
          };
          // Kiểm tra xem có sự thay đổi nào ở form trước đó không
          const hasFieldChange =
            draftData?.hasFieldChange && sameWarehouse ? true : false;
          const info = {
            draftString: DraftStrings.inventory,
            type: ActionType.ADD,
            action: () => {
              setIsOpenInventoryModal(false);
              setIsRefresh((pre) => !pre);
              setIsRefreshChild((pre) => !pre);
              removeState([DraftStrings.inventory]);
            },
            record: null,
          };

          if (hasFieldChange) {
            setModalProps({
              open: true,
              title: 'Thông báo',
              children: (
                <AppParagraph>
                  {'Đã có dữ liệu trước đó, bạn có muốn sử dụng lại không?'}
                </AppParagraph>
              ),
              okText: 'Đồng ý',
              onOk: async () => {
                setModalProps((prev) => ({ ...prev, open: false }));
                info.record = draftData;
                saveState(DraftStrings.inventory, draftData);
                setModalInformation(info);
                setIsOpenInventoryModal(true);
              },
              cancelText: 'Không',
              onCancel: () => {
                setModalProps((prev) => ({ ...prev, open: false }));
                info.record = inventoryData;
                saveState(DraftStrings.inventory, {
                  ...inventoryData,
                  hasFieldChange: false,
                });
                setModalInformation(info);
                setIsOpenInventoryModal(true);
              },
              onClosable: () => {
                setModalProps((prev) => ({ ...prev, open: false }));
              },
              width: 480,
            });
          } else {
            info.record = inventoryData;
            saveState(DraftStrings.inventory, inventoryData);
            setModalInformation(info);
            setIsOpenInventoryModal(true);
          }
          break;
        case WarehouseAction.IMPORT: {
          // Import inventory
          const info = {
            draftString: '',
            type: ActionType.IMPORT,
            action: () => {
              setIsOpenImportInventoryModal(false);
              setIsRefresh((pre) => !pre);
              setIsRefreshChild((pre) => !pre);
            },
            record: record,
          };
          setModalInformation(info);
          createInventoryDataSource(record, '');
          setIsOpenImportInventoryModal(true);
          break;
        }
        case WarehouseAction.EDIT: {
          // Edit inventory warehouse
          const code = record?.code;
          if (!code) return;
          const res: any = await dispatch(
            onGetInventoryWarehouseDetailByCode(code),
          );
          const info = {
            draftString: DraftStrings.inventoryWarehouse,
            type: ActionType.EDIT,
            action: () => {
              setIsOpenInventoryWarehouseModal(false);
              setIsRefresh((pre) => !pre);
              setIsRefreshChild((pre) => !pre);
            },
            record: res,
          };
          setModalInformation(info);
          setIsOpenInventoryWarehouseModal(true);
          break;
        }
        case WarehouseAction.DELETE: {
          // Delete inventory warehouse
          setModalProps({
            open: true,
            title: <IntlMessages id="common.submit" />,
            children: (
              <span>
                {'Bạn có chắc chắn muốn xóa kho hàng '}
                <strong>{`${record?.code} - ${record?.name}`}</strong>{' '}
                {'này không?'}
              </span>
            ),
            okText: <IntlMessages id="common.agree" />,
            onOk: async () => {
              setModalProps((prev) => ({ ...prev, confirmLoading: true }));
              await dispatch(onDeleteInventoryWarehouse(record?.code));
              setModalProps((prev) => ({
                ...prev,
                open: false,
                confirmLoading: false,
              }));
              setIsRefresh((pre) => !pre);
              if (record.code === currentRecord?.code) {
                setCurrenRecord(null);
              }
            },
            cancelText: <IntlMessages id="common.cancel" />,
            onCancel: () => {
              setModalProps((prev) => ({ ...prev, open: false }));
            },
            onClosable: () => {
              setModalProps((prev) => ({ ...prev, open: false }));
            },
            width: 480,
          });
          break;
        }
        default:
          break;
      }
    },
    [currentRecord, dispatch],
  );

  const handleChangeSearchParams = useCallback(
    async (values: any, emptyParams?: boolean) => {
      setSearchParams({
        ...searchParams,
        ...values,
      });
      if (emptyParams != undefined) {
        setEmptyParams(emptyParams);
      }
      setCurrenRecord(null);
    },
    [searchParams],
  );

  const handleClickRow = (record: any) => {
    setCurrenRecord(record);
  };

  const handleDoubleClickRow = (record: any) => {
    handleAction(WarehouseAction.VIEW_DETAIL, record);
  };

  return {
    searchParams,
    total,
    columns,
    loading,

    dataSource,
    currentPage,
    setIsRefresh,
    setCurrentPage,
    currentRecord,
    isRefreshChild,
    setIsRefreshChild,

    handleCreateWarehouse,

    modalProps,

    handleChangeSearchParams,

    isOpenInventoryModal,
    isOpenImportInventoryModal,
    setIsOpenImportInventoryModal,
    setIsOpenInventoryModal,

    modalInformation,
    setModalInformation,
    isOpenInventoryWarehouseModal,
    setIsOpenInventoryWarehouseModal,
    handleClickRow,
    handleDoubleClickRow,

    emptyParams,
  };
};

export default useInventoryWarehouse;

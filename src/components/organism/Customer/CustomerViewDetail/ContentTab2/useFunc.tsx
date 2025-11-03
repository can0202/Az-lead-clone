import { Menu, message, Tooltip } from 'antd';
import { useCallback, useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { AiOutlineEllipsis } from 'react-icons/ai';
import { AppState } from '@auth0/auth0-react';
import { useIntl } from 'react-intl';

import { pageSize } from 'shared/constants/AppConst';
import { addLeadingZeros } from 'utils/FormUtils';
import ObjectHelper from 'utils/ObjectHelper';
import {
  onDeleteCustomerInventories,
  onGetCustomersInventoryInterested,
} from 'redux/actions/Customer';
import AppControlAction from 'components/atoms/AppControlAction';
import IntlMessages from '@crema/utility/IntlMessages';
import AppTag from 'components/atoms/AppTag';
import AppPopover from 'components/atoms/AppPopover';
import AppText from 'components/atoms/AppText';
import { onCheckInventoriesAccess } from 'redux/actions/Inventory';
import { InventoriesPermission } from 'shared/constants/AppPermission';
import { InventoriesAction } from 'shared/constants/AppActions';
import { APP_MESSAGE } from 'shared/constants/AppMessage';

const useCustomDetailTab2 = (record: any, activeValue: string) => {
  const dispatch = useDispatch();
  const { messages } = useIntl();
  const [info, setInfo] = useState<any>(null);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [infoInventory, setInfoInventory] = useState<any>(null);
  const [loading, setLoading] = useState(false);
  const [total, setTotal] = useState(0);
  const [currentPage, setCurrentPage] = useState(1);
  const [dataSource, setDataSource] = useState<Array<any> | undefined>(
    undefined,
  );

  const { menuPermissions, currentUser } = useSelector<
    AppState,
    AppState['auth']
  >(({ auth }) => auth);
  const inventoriesPermission: Array<string> = menuPermissions
    ? menuPermissions['products']
    : [];

  const [isSearchAll, setIsSearchAll] = useState(true);
  const [searchWithDefaultValues, setSearchWithDefaultValues] = useState(true);

  const [open, setOpen] = useState(false);
  const [modalData, setModalData] = useState<{
    title: any;
    description?: any;
    submitText?: any;
    handleSubmit: () => void;
    closeText?: any;
    handleClose?: () => void;
    width: number;
  }>({
    title: '',
    description: '',
    submitText: '',
    handleSubmit: () => {},
    closeText: '',
    handleClose: () => {},
    width: 480,
  });

  const [searchParams, setSearchParams] = useState<{
    page: number;
    pageSize: number;
    customerCode: string;
    searchText: string;
    inventoryWarehouseCode: string;
    status: string;
    moduleType: string;
    inventoryCode: string;
  }>({
    page: 1,
    pageSize: pageSize.DEFAULT,
    customerCode: '',
    searchText: '',
    inventoryWarehouseCode: '',
    status: '',
    moduleType: '2',
    inventoryCode: '',
  });

  const initialColumns: any = [
    {
      title: 'STT',
      dataIndex: 'index',
      textAlign: 'center',
      width: 50,
      align: 'center',
      render: (text, record) => {
        const index = record?.index;
        const page = (currentPage - 1) * pageSize.DEFAULT + index + 1;
        return (
          <AppText ellipsis>
            {addLeadingZeros(
              page,
              page.toString().length + (1 - page.toString().length),
            )}
          </AppText>
        );
      },
    },
    {
      title: messages['common.code'] as string,
      width: 120,
      dataIndex: 'code',
      key: 'code',
      render: (_: any, record: any) => {
        return (
          <Tooltip title={record?.code}>
            <AppText ellipsis>{record?.code}</AppText>
          </Tooltip>
        );
      },
    },
    {
      title: messages['common.productCode'] as string,
      width: 120,
      dataIndex: 'productCode',
      key: 'productCode',
      render: (_: any, record: any) => {
        return (
          <Tooltip title={record?.inventory?.productCode}>
            <AppText ellipsis>{record?.inventory?.productCode}</AppText>
          </Tooltip>
        );
      },
    },
    {
      title: messages['common.realEstateName'] as string,
      dataIndex: 'name',
      key: '4',
      width: 200,
      render: (_: any, record: any) => {
        return (
          <Tooltip title={record?.inventory?.name ?? ''}>
            <AppText ellipsis>{record?.inventory?.name ?? '-'}</AppText>
          </Tooltip>
        );
      },
    },
    {
      title: messages['common.warehouse'] as string,
      dataIndex: 'warehouse',
      key: '4',
      width: 200,
      render: (_: any, record: any) => {
        return (
          <Tooltip title={record?.inventory?.inventoryWarehouse?.name ?? ''}>
            <AppText ellipsis>
              {record?.inventory?.inventoryWarehouse?.name ?? '-'}
            </AppText>
          </Tooltip>
        );
      },
    },
    {
      title: messages['common.status'] as string,
      dataIndex: 'status',
      key: '4',
      width: 120,
      render: (_: any, record: any) => {
        return (
          <AppTag
            title={record?.inventory?.approveStatus?.name}
            color={record?.inventory?.approveStatus?.color}
          />
        );
      },
    },
    {
      title: messages['common.action'] as string,
      key: 'action',
      width: 100,
      align: 'center',
      fixed: 'right',
      render: (_: any, record: any) => {
        const hasAction =
          inventoriesPermission?.includes(InventoriesPermission.VIEW_DETAIL) ||
          inventoriesPermission?.includes(InventoriesPermission.DELETE);
        const content = (
          <div style={{ display: 'flex' }}>
            <Menu
              className="popover-menu"
              onClick={(e) => {
                e.domEvent.stopPropagation();
                handleAction(e.key, record);
              }}
            >
              {/* Đã confirm với Hợp: Phụ thuộc vào quyền của inventoriesPermission */}
              {inventoriesPermission?.includes(
                InventoriesPermission.VIEW_DETAIL,
              ) && (
                <Menu.Item key={InventoriesAction.VIEW_DETAIL}>
                  <AppControlAction variant="view" />
                  <IntlMessages id="common.viewDetail" />
                </Menu.Item>
              )}
              {inventoriesPermission?.includes(
                InventoriesPermission.DELETE,
              ) && (
                <Menu.Item key={InventoriesAction.DELETE}>
                  <AppControlAction variant="delete" />
                  <IntlMessages id="common.delete" />
                </Menu.Item>
              )}
            </Menu>
          </div>
        );
        return (
          hasAction && (
            <AppPopover content={content} placement="topLeft" zIndex={99}>
              <AiOutlineEllipsis
                onClick={(e) => e.stopPropagation()}
                style={{ cursor: 'pointer', fontSize: '22px' }}
              />
            </AppPopover>
          )
        );
      },
    },
  ];
  const [columns, setColumns] = useState<any>(initialColumns);

  useEffect(() => {
    if (activeValue === '2') {
      const fetchEmployeeLogs = async () => {
        setLoading(true);
        const isSearchAll = ObjectHelper.isEmpty(searchParams, [
          'page',
          'pageSize',
        ]);
        setIsSearchAll(isSearchAll);
        const customerCode = record?.code;
        const newSearchParams = {
          ...searchParams,
          customerCode: customerCode,
        };
        const res: any = await dispatch(
          onGetCustomersInventoryInterested(newSearchParams),
        );

        const dataSource: Array<any> = [];
        const elements: Array<any> = res?.elements || [];

        elements.map((item: any, index: number) => {
          dataSource.push({
            ...item,
            index: index,
            id: item?.inventory?.code,
            key: item?.inventory?.code ? item?.inventory?.code : index,
          });
        });
        setTotal(res?.total ?? 0);
        setCurrentPage(res?.currentPage ?? 1);
        setDataSource(dataSource);
        setColumns(initialColumns);
        setLoading(false);
      };
      fetchEmployeeLogs();
    }
  }, [searchParams, activeValue]);

  const handleAction = async (key: string, record: any) => {
    switch (key) {
      case InventoriesAction.VIEW_DETAIL: {
        const req = {
          shopId: currentUser?.currentLoginShop?.id,
          code: record?.inventory?.code,
        };
        const res: any = await onCheckInventoriesAccess(req);
        if (res?.code == '200') {
          setInfoInventory(record?.inventory);
          setDrawerOpen(true);
        } else {
          const messages = res?.message || APP_MESSAGE.NO_ACCESS;
          message.error(messages);
        }
        break;
      }
      case InventoriesAction.DELETE: {
        // Delete inventory
        setModalData({
          title: <IntlMessages id="common.submit" />,
          description: (
            <p style={{ marginBottom: 0 }}>
              Bạn có chắc chắn muốn xóa sản phẩm quan tâm
              <strong>{` ${record?.inventory?.code} - ${record?.inventory?.name} `}</strong>
              ra khỏi khách hàng này không?
            </p>
          ),
          submitText: <IntlMessages id="common.agree" />,
          closeText: <IntlMessages id="common.cancel" />,
          handleSubmit: async () => {
            await dispatch(onDeleteCustomerInventories(record?.code));
            setOpen(false);
            handleChangeSearchParams({
              ...searchParams,
            });
          },
          handleClose: () => {
            setOpen(false);
          },
          width: 480,
        });
        setOpen(true);
        break;
      }
      default: {
        break;
      }
    }
  };

  // Handle Sales Program Modal
  const [isOpenConfirmTransaction, setIsOpenConfirmTransaction] =
    useState(false);

  const handleChangeSearchParams = (values: any) => {
    const newSearchParams = {
      ...searchParams,
      ...values,
    };
    const searchWithDefaultValues = ObjectHelper.isEmpty(newSearchParams, [
      'page',
      'pageSize',
      'moduleType',
    ]);
    setSearchWithDefaultValues(searchWithDefaultValues);
    setSearchParams(newSearchParams);
  };

  const handleDoubleClick = useCallback((record: any) => {
    handleAction(InventoriesAction.VIEW_DETAIL, record);
  }, []);

  return {
    isSearchAll,
    total,
    columns,
    loading,
    dataSource,
    currentPage,
    setCurrentPage,

    info,
    setInfo,
    isOpenConfirmTransaction,
    setIsOpenConfirmTransaction,
    handleChangeSearchParams,
    modalData,
    setOpen,
    open,

    setDrawerOpen,
    drawerOpen,
    infoInventory,
    handleDoubleClick,
    searchWithDefaultValues,
  };
};

export default useCustomDetailTab2;

import { Menu, message, Tooltip } from 'antd';
import { useCallback, useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { AiOutlineEllipsis } from 'react-icons/ai';
import { AppState } from '@auth0/auth0-react';

import { pageSize } from 'shared/constants/AppConst';
import { addLeadingZeros } from 'utils/FormUtils';
import {
  onCheckCustomerAccess,
  onGetCustomersInventoryInterested,
} from 'redux/actions/Customer';
import AppControlAction from 'components/atoms/AppControlAction';
import IntlMessages from '@crema/utility/IntlMessages';
import AppPopover from 'components/atoms/AppPopover';
import { ActionType } from 'shared/constants/AppVariables';
import AppText from 'components/atoms/AppText';
import { CustomerPermission } from 'shared/constants/AppPermission';
import { APP_MESSAGE } from 'shared/constants/AppMessage';

const useFunc = (inventoryRecord: any, activeValue: string) => {
  const { menuPermissions, currentUser } = useSelector<
    AppState,
    AppState['auth']
  >(({ auth }) => auth);
  const permission: Array<string> = menuPermissions?.['customers'] || [];
  const dispatch = useDispatch();
  const [emptyParams, setEmptyParams] = useState(true);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [customer, setCustomer] = useState(null);
  const [loading, setLoading] = useState(false);
  const [total, setTotal] = useState(0);
  const [currentPage, setCurrentPage] = useState(1);
  const [dataSource, setDataSource] = useState<Array<any> | undefined>(
    undefined,
  );
  const [searchParams, setSearchParams] = useState<{
    page: number;
    pageSize: number;
    customerCode: string;
    searchText: string;
    moduleType: string;
    inventoryCode: string;
  }>({
    page: 1,
    pageSize: pageSize.DEFAULT,
    customerCode: '',
    searchText: '',
    moduleType: '1',
    inventoryCode: '',
  });

  const initialColumns: any = [
    {
      title: 'STT',
      dataIndex: 'index',
      width: 40,
      align: 'center',
    },
    {
      title: <IntlMessages id="common.code" />,
      width: 70,
      dataIndex: 'code',
      key: 'code',
      render: (_: any, record: any) => {
        return (
          <Tooltip title={record?.customer?.code ?? ''}>
            <AppText ellipsis>{record?.customer?.code}</AppText>
          </Tooltip>
        );
      },
    },
    {
      title: 'Họ và tên',
      dataIndex: 'name',
      key: '2',
      width: 300,
      render: (_: any, record: any) => {
        return (
          <Tooltip title={record?.customer?.name ?? ''}>
            <div className="ellipsis-text">{record?.customer?.name ?? ''}</div>
          </Tooltip>
        );
      },
    },
    {
      title: 'Số điện thoại',
      dataIndex: 'phone',
      key: 'phone',
      width: 100,
      render: (_: any, record: any) => {
        return (
          <Tooltip title={record?.customer?.phone ?? ''}>
            <div className="ellipsis-text">{record?.customer?.phone ?? ''}</div>
          </Tooltip>
        );
      },
    },
    {
      title: 'Thao tác',
      key: 'action',
      width: 70,
      fixed: 'right',
      render: (_: any, record: any) => {
        const content = (
          <div style={{ display: 'flex' }}>
            <Menu
              className="popover-menu"
              onClick={(e) => {
                e.domEvent.stopPropagation();
                handleAction(e.key, record);
              }}
            >
              <Menu.Item key={'view'}>
                <AppControlAction variant="view" />
                <IntlMessages id="common.viewDetail" />
              </Menu.Item>
            </Menu>
          </div>
        );
        return (
          permission?.includes(CustomerPermission.VIEW_DETAIL) && (
            <AppPopover content={content} placement="topLeft" zIndex={99}>
              <AiOutlineEllipsis
                onClick={(e) => e.stopPropagation()}
                style={{ cursor: 'pointer', fontSize: '22px' }}
              />
            </AppPopover>
          )
        );
      },
      align: 'center',
    },
  ];

  const [columns, setColumns] = useState(initialColumns);

  useEffect(() => {
    if (activeValue === '2') {
      const fetchEmployeeLogs = async () => {
        setLoading(true);
        const code = inventoryRecord?.code;
        const newSearchParams = {
          ...searchParams,
          inventoryCode: code,
        };

        const res: any = await dispatch(
          onGetCustomersInventoryInterested(newSearchParams),
        );
        const dataSource: Array<any> = [];
        const elements: Array<any> = res?.elements || [];
        const current = res?.currentPage ?? 1;
        elements.map((item: any, index: number) => {
          const page = (current - 1) * pageSize.DEFAULT + index + 1;
          dataSource.push({
            ...item,
            index: addLeadingZeros(
              page,
              page.toString().length + (1 - page.toString().length),
            ),
            id: item.code,
            key: item?.code ? item?.code : index,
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

  const handleAction = async (action: any, record: any) => {
    switch (action) {
      case ActionType.VIEW: {
        const req = {
          shopId: currentUser?.currentLoginShop?.id,
          code: record?.customer?.code,
        };
        //  Đã check với Hợp
        const res: any = await dispatch(onCheckCustomerAccess(req));
        if (res?.code == '200') {
          setCustomer(record);
          setDrawerOpen(true);
        } else {
          message.error(APP_MESSAGE.NO_ACCESS);
        }
        break;
      }
      default: {
        break;
      }
    }
  };

  const handleChangeSearchParams = (values: any, emptyParams?: boolean) => {
    setSearchParams({
      ...searchParams,
      ...values,
    });
    if (emptyParams != undefined) {
      setEmptyParams(false);
    }
  };

  // const handleChangeSearchParams = useCallback(
  //   (values: any) => {
  //     setSearchParams({
  //       ...searchParams,
  //       ...values,
  //     });
  //     if (emptyParams != undefined) {
  //       setEmptyParams(emptyParams);
  //     }
  //   },

  //   [searchParams],
  // );

  const handleDoubleClick = useCallback((record: any) => {
    setCustomer(record);
    setDrawerOpen(true);
  }, []);

  return {
    total,
    columns,
    loading,
    dataSource,
    currentPage,
    setCurrentPage,
    handleChangeSearchParams,
    drawerOpen,
    setDrawerOpen,
    customer,
    setCustomer,
    handleDoubleClick,
    emptyParams,
  };
};

export default useFunc;

import { Menu, Popover, Tooltip } from 'antd';
import { useEffect, useState } from 'react';
import { useDispatch } from 'react-redux';
import { AiOutlineEllipsis } from 'react-icons/ai';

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

const useCustomDetailTab2 = (record: any, activeValue: string) => {
  const dispatch = useDispatch();
  const [info, setInfo] = useState<any>(null);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [infoInventory, setInfoInventory] = useState<any>(null);
  const [loading, setLoading] = useState(false);
  const [total, setTotal] = useState(0);
  const [currentPage, setCurrentPage] = useState(1);
  const [dataSource, setDataSource] = useState<Array<any> | undefined>(
    undefined,
  );

  const [isSearchAll, setIsSearchAll] = useState(true);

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
    // isAlphabet: boolean;
  }>({
    page: 1,
    pageSize: pageSize.DEFAULT,
    customerCode: '',
    searchText: '',
    inventoryWarehouseCode: '',
    status: '',
    moduleType: '2',
    inventoryCode: '',
    // isAlphabet: true,
  });
  const initialColumns: any = [
    {
      title: 'STT',
      dataIndex: 'index',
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
      title: 'Mã',
      width: 100,
      dataIndex: 'code',
      key: 'code',
      render: (_: any, record: any) => {
        return (
          <Tooltip title={record?.inventory?.code}>
            <AppText ellipsis>{record?.inventory?.code}</AppText>
          </Tooltip>
        );
      },
    },
    {
      title: <IntlMessages id="common.realEstateName" />,
      dataIndex: 'name',
      key: '4',
      width: 200,
      render: (_: any, record: any) => {
        return (
          <Tooltip title={record?.inventory?.name ?? ''}>
            <div className="ellipsis-text">{record?.inventory?.name ?? ''}</div>
          </Tooltip>
        );
      },
    },
    {
      title: 'Kho hàng',
      dataIndex: 'warehouse',
      key: '4',
      width: 120,
      render: (_: any, record: any) => {
        return (
          <Tooltip title={record?.inventory?.inventoryWarehouse?.name ?? ''}>
            <div className="ellipsis-text">
              {record?.inventory?.inventoryWarehouse?.name ?? ''}
            </div>
          </Tooltip>
        );
      },
    },
    {
      title: 'Trạng thái',
      dataIndex: 'status',
      key: '4',
      width: 120,
      render: (_: any, record: any) => {
        return (
          <AppTag
            title={record?.inventory?.status?.name}
            color={record?.inventory?.status?.color}
          />
        );
      },
    },
    {
      title: 'Thao tác',
      key: 'action',
      width: 70,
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
              <Menu.Item key={1}>
                <AppControlAction variant="view" />
                <IntlMessages id="common.viewDetail" />
              </Menu.Item>
              <Menu.Item key={2}>
                <AppControlAction variant="delete" />
                <IntlMessages id="common.delete" />
              </Menu.Item>
            </Menu>
          </div>
        );
        return (
          <AppPopover content={content} placement="topLeft" zIndex={99}>
            <AiOutlineEllipsis
              onClick={(e) => e.stopPropagation()}
              style={{ cursor: 'pointer', fontSize: '22px' }}
            />
          </AppPopover>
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
            code: item?.code ? item?.code : index,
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

  const handleAction = (key: string, record: any) => {
    switch (key) {
      case '1': {
        setInfoInventory(record?.inventory);
        setDrawerOpen(true);
        break;
      }
      case '2': {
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
    setSearchParams({
      ...searchParams,
      ...values,
    });
  };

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
  };
};

export default useCustomDetailTab2;

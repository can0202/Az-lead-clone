import { Col, Form, Menu, Popover, Tooltip } from 'antd';
import { useEffect, useState } from 'react';
import { AiOutlineEllipsis } from 'react-icons/ai';
import { useDispatch, useSelector } from 'react-redux';
import { useIntl } from 'react-intl';
import { AppState } from '@auth0/auth0-react';

import IntlMessages from '@crema/utility/IntlMessages';
import AppTag from 'components/atoms/AppTag';
import { pageSize } from 'shared/constants/AppConst';
import {
  onDeleteInventorySalesProgram,
  onEnrollInventorySalesProgram,
  onSearchInventoriesInSalesProgram,
} from 'redux/actions/SalesPrograms';
import { addLeadingZeros } from 'utils/FormUtils';
import AppControlAction from 'components/atoms/AppControlAction';
import TransactionDetail from 'components/organism/SalesTransaction/TransactionDetail';
import {
  onAdminApproveStatusInventoryInSalesProgram,
  onUpdateTransactionStatus,
} from 'redux/actions/SalesTransactions';
import ObjectHelper from 'utils/ObjectHelper';
import RejectInventory from 'components/organism/AdminVars/RejectInventory';
import AppTitleLable from 'components/atoms/AppTitleLable';
import { SalesProgramDetailPermission } from 'shared/constants/AppPermission';
import AppPopover from 'components/atoms/AppPopover';
import { SalesTransactionAction } from 'shared/constants/AppActions';
import AppText from 'components/atoms/AppText';

const useSalesProgramDetailTable = (
  record: any,
  isRefreshChild: boolean,
  setIsRefreshChild: (value: boolean) => void,
) => {
  const { menuPermissions } = useSelector<AppState, AppState['auth']>(
    ({ auth }) => auth,
  );
  const permission = menuPermissions['sales-program'];
  const { messages } = useIntl();
  const dispatch = useDispatch();
  const [form] = Form.useForm();
  const [total, setTotal] = useState(0);
  const [currentPage, setCurrentPage] = useState(1);
  const [dataSource, setDataSource] = useState<Array<any> | undefined>(
    undefined,
  );
  const [loading, setLoading] = useState(false);
  const [isRefresh, setIsRefresh] = useState(false);
  const [isSearchAll, setIsSearchAll] = useState(true);
  const [searchParams, setSearchParams] = useState<{
    page: number;
    pageSize: number;
    searchText: string;
    salesProgramCode: string;
    inventoryWarehouseCode: string;
    status: string;
  }>({
    page: 1,
    pageSize: pageSize.DEFAULT,
    searchText: '',
    salesProgramCode: '',
    inventoryWarehouseCode: '',
    status: '',
  });
  const [open, setOpen] = useState(false);
  const [modalData, setModalData] = useState<{
    title: any;
    description?: any;
    submitText?: any;
    handleSubmit: () => void;
    closeText?: any;
    handleClose?: () => void;
    width: number;
    height?: any;
  }>({
    title: '',
    description: '',
    submitText: '',
    handleSubmit: () => {},
    closeText: '',
    handleClose: () => {},
    width: 480,
    height: '',
  });

  const [info, setInfo] = useState<any>(null);

  const [isOpenConfirmTransaction, setIsOpenConfirmTransaction] =
    useState(false);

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
      title: 'Mã MH',
      width: 60,
      dataIndex: 'inventoryCode',
      textAlign: 'center',
      key: '1',
      render: (_: any, record: any) => {
        return (
          <Tooltip title={record?.inventory?.code}>
            <div className="ellipsis-text">{record?.inventory?.code}</div>
          </Tooltip>
        );
      },
    },
    {
      key: '2',
      title: 'Tên',
      width: 120,
      dataIndex: 'inventoryName',
      ellipsis: {
        showTitle: false,
      },
      render: (_: any, record: any) => {
        return (
          <Tooltip title={record?.inventory?.name}>
            <div className="ellipsis-text">{record?.inventory?.name}</div>
          </Tooltip>
        );
      },
    },
    {
      key: '3',
      title: 'Kho hàng',
      dataIndex: 'inventoryWarehouseName',
      width: 120,
      render: (_: any, record: any) => {
        return (
          <Tooltip title={record?.inventoryWarehouse?.name}>
            <div className="ellipsis-text">
              {record?.inventoryWarehouse?.name}
            </div>
          </Tooltip>
        );
      },
    },
    {
      title: <IntlMessages id="common.status" />,
      dataIndex: 'inventorySalesStatus',
      key: '4',
      width: 70,
      ellipsis: {
        showTitle: false,
      },
      render: (text, record) => {
        return (
          <AppTag
            title={record?.status?.name ?? 'Không có'}
            color={`${record?.status?.color ?? '000'}`}
          />
        );
      },
    },
    {
      title: 'Thao tác',
      key: 'action',
      width: 50,
      align: 'center',
      render: (_: any, record: any) => {
        if (record?.actionsEnable?.length === 0) return <> </>;
        const actionsEnable: Array<string> = record?.actionsEnable ?? [];
        const content = (
          <div style={{ display: 'flex' }}>
            <Menu
              className="popover-menu"
              onClick={(e) => {
                e.domEvent.stopPropagation();
                handleAction(e.key, record);
              }}
            >
              {actionsEnable?.includes(SalesTransactionAction.VIEW_DETAIL) &&
                permission?.includes(
                  SalesProgramDetailPermission.VIEW_DETAIL,
                ) && (
                  <Menu.Item key={SalesTransactionAction.VIEW_DETAIL}>
                    <AppControlAction variant="view" />
                    <IntlMessages id="common.viewDetail" />
                  </Menu.Item>
                )}
              {actionsEnable?.includes(SalesTransactionAction.VIEW_TRADERS) &&
                permission?.includes(
                  SalesProgramDetailPermission.VIEW_TRADERS,
                ) && (
                  <Menu.Item key={SalesTransactionAction.VIEW_TRADERS}>
                    <AppControlAction variant="view" />
                    <IntlMessages id="common.viewTraders" />
                  </Menu.Item>
                )}
              {actionsEnable?.includes(
                SalesTransactionAction.PENDING_TRANSACTION,
              ) &&
                permission?.includes(SalesProgramDetailPermission.PENDING) && (
                  <Menu.Item key={SalesTransactionAction.PENDING_TRANSACTION}>
                    <AppControlAction variant="pause" />
                    <IntlMessages id="common.pending" />
                  </Menu.Item>
                )}
              {actionsEnable?.includes(
                SalesTransactionAction.RE_OPEN_TRANSACTION,
              ) &&
                permission?.includes(SalesProgramDetailPermission.REOPEN) && (
                  <Menu.Item key={SalesTransactionAction.RE_OPEN_TRANSACTION}>
                    <AppControlAction variant="open" />
                    <IntlMessages id="common.reopen" />
                  </Menu.Item>
                )}
              {actionsEnable?.includes(
                SalesTransactionAction.CONFIRM_TRANSACTION,
              ) &&
                permission?.includes(
                  SalesProgramDetailPermission.SUCCESS_TRANSACTION,
                ) && (
                  <Menu.Item key={SalesTransactionAction.CONFIRM_TRANSACTION}>
                    <AppControlAction variant="confirm" />
                    <IntlMessages id="common.confirmTransaction" />
                  </Menu.Item>
                )}
              {actionsEnable?.includes(
                SalesTransactionAction.DELETE_INVENTORY,
              ) &&
                permission?.includes(SalesProgramDetailPermission.DELETE) && (
                  <Menu.Item key={SalesTransactionAction.DELETE_INVENTORY}>
                    <AppControlAction variant="delete" />
                    <IntlMessages id="common.deleteTransaction" />
                  </Menu.Item>
                )}

              {actionsEnable?.includes(SalesTransactionAction.SEND_APPROVAL) &&
                permission?.includes(
                  SalesProgramDetailPermission.SEND_APPROVAL,
                ) && (
                  <Menu.Item key={SalesTransactionAction.SEND_APPROVAL}>
                    <AppControlAction variant="approval" />
                    <IntlMessages id="common.approval" />
                  </Menu.Item>
                )}
              {actionsEnable?.includes(
                SalesTransactionAction.CANCEL_SEND_APPROVAL,
              ) &&
                permission?.includes(
                  SalesProgramDetailPermission.CANCEL_SEND_APPROVAL,
                ) && (
                  <Menu.Item key={SalesTransactionAction.CANCEL_SEND_APPROVAL}>
                    <AppControlAction variant="cancel" />
                    <IntlMessages id="common.cancelApproval" />
                  </Menu.Item>
                )}
              {actionsEnable?.includes(
                SalesTransactionAction.ADMIN_INREVIEW,
              ) && (
                <Menu.Item key={SalesTransactionAction.ADMIN_INREVIEW}>
                  <AppControlAction variant="confirm" />
                  <IntlMessages id="common.inreview" />
                </Menu.Item>
              )}
              {actionsEnable?.includes(SalesTransactionAction.ADMIN_ACCEPT) && (
                <Menu.Item key={SalesTransactionAction.ADMIN_ACCEPT}>
                  <AppControlAction variant="confirm" />
                  <IntlMessages id="common.approve" />
                </Menu.Item>
              )}
              {/* Mock API để test chức năng */}
              <Menu.Item key={SalesTransactionAction.ENROLL}>
                <AppControlAction variant="confirm" />
                <IntlMessages id="common.enrollTransaction" />
              </Menu.Item>
              <Menu.Item key={SalesTransactionAction.ADMIN_REJECT}>
                <AppControlAction variant="pause" />
                <IntlMessages id="common.reject" />
              </Menu.Item>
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
  const [columns, setColumns] = useState(initialColumns);

  useEffect(() => {
    if (record) {
      setSearchParams({
        page: 1,
        pageSize: pageSize.DEFAULT,
        searchText: '',
        inventoryWarehouseCode: '',
        status: '',
        salesProgramCode: record?.code,
      });
    } else {
      setTotal(0);
      setDataSource([]);
    }
  }, [record]);

  useEffect(() => {
    const fetchSalesProgramsDetails = async () => {
      const salesProgramCode = searchParams?.salesProgramCode;
      if (!salesProgramCode) return;
      setLoading(true);
      const isSearchAll = ObjectHelper.isEmpty(searchParams, [
        'page',
        'pageSize',
        'salesProgramCode',
      ]);
      setIsSearchAll(isSearchAll);

      const res: any = await dispatch(
        onSearchInventoriesInSalesProgram(searchParams),
      );
      const dataSource: Array<any> = [];
      const elements = res?.elements || [];
      elements.forEach((item: any, index: number) => {
        dataSource.push({
          ...item,
          index: index,
          code: item?.code,
          key: item?.code ? item?.code : index,
        });
      });
      setCurrentPage(res?.currentPage || 1);
      setTotal(res?.total || 0);
      setDataSource(dataSource);
      setColumns(initialColumns);
      setLoading(false);
      setIsRefreshChild(false);
    };
    fetchSalesProgramsDetails();
  }, [searchParams, isRefresh, isRefreshChild]);

  const handleAction = (key: string, record: any) => {
    switch (key) {
      case SalesTransactionAction.VIEW_DETAIL: {
        // View Detail
        setModalData({
          title: (
            <AppTitleLable
              title={'common.inventoryInfo'}
              recordTitle={record?.inventory?.code}
            />
          ),
          description: (
            <TransactionDetail record={record} viewerActiveValue="1" />
          ),
          submitText: <IntlMessages id="common.close" />,
          handleSubmit: () => {
            setOpen(false);
          },
          width: 1200,
          height: 500,
        });
        setOpen(true);
        break;
      }
      case SalesTransactionAction.VIEW_TRADERS: {
        // View traders
        setModalData({
          title: (
            <AppTitleLable
              title={'common.inventoryInfo'}
              recordTitle={record?.inventory?.code}
            />
          ),
          description: (
            <TransactionDetail record={record} viewerActiveValue="3" />
          ),
          submitText: <IntlMessages id="common.close" />,
          handleSubmit: () => {
            setOpen(false);
          },
          width: 1200,
          height: 500,
        });
        setOpen(true);
        break;
      }
      case SalesTransactionAction.PENDING_TRANSACTION: {
        // Pending transaction
        setModalData({
          title: `Thông báo`,
          description: (
            <p>
              Bạn có chắc chắn muốn tạm ngưng giao dịch{' '}
              <strong>{`${record?.inventory?.code} - ${record?.inventory?.name} `}</strong>
              không?
            </p>
          ),
          submitText: messages['common.agree'] as string,
          closeText: messages['common.cancel'] as string,
          handleClose: () => {
            setOpen(false);
          },
          handleSubmit: async () => {
            const action = SalesTransactionAction.PENDING_TRANSACTION;
            const code = record?.code;
            const payload = {
              action,
              code,
            };
            const res: any = await dispatch(onUpdateTransactionStatus(payload));
            if (res) {
              setSearchParams({
                ...searchParams,
                page: 1,
              });
              setOpen(false);
            }
          },
          width: 480,
        });
        setOpen(true);
        break;
      }
      case SalesTransactionAction.RE_OPEN_TRANSACTION: {
        // Reopen transaction
        setModalData({
          title: `Thông báo`,
          description: (
            <p>
              Bạn có chắc chắn muốn mở lại giao dịch{' '}
              <strong>{`${record?.inventory?.code} - ${record?.inventory?.name} `}</strong>
              không?
            </p>
          ),
          submitText: 'Đồng ý',
          closeText: messages['common.cancel'] as string,
          handleClose: () => {
            setOpen(false);
          },
          handleSubmit: async () => {
            const action = SalesTransactionAction.RE_OPEN_TRANSACTION;
            const code = record?.code;
            const payload = {
              action,
              code,
            };
            const res: any = await dispatch(onUpdateTransactionStatus(payload));
            if (res) {
              setSearchParams({
                ...searchParams,
                page: 1,
              });
            }
            setOpen(false);
          },
          width: 480,
        });
        setOpen(true);
        break;
      }
      case SalesTransactionAction.CONFIRM_TRANSACTION: {
        // Confirm transaction
        setInfo(record);
        setIsOpenConfirmTransaction(true);
        break;
      }
      case SalesTransactionAction.DELETE_INVENTORY: {
        setModalData({
          title: `Thông báo`,
          description: (
            <p>
              Bạn có chắc chắn muốn xoá{' '}
              <strong>{`${record?.inventory?.code} - ${record?.inventory?.name} `}</strong>
              không?
            </p>
          ),
          submitText: <IntlMessages id="common.agree" />,
          closeText: <IntlMessages id="common.cancel" />,
          handleSubmit: async () => {
            const salesProgramDetailCode = record?.code;
            await dispatch(
              onDeleteInventorySalesProgram(salesProgramDetailCode),
            );
            setOpen(false);
            setIsRefresh((pre) => !pre);
          },
          handleClose: () => {
            setOpen(false);
          },
          width: 480,
        });
        setOpen(true);
        break;
      }
      case SalesTransactionAction.SEND_APPROVAL: {
        // Send approve
        setModalData({
          title: `Thông báo`,
          description: (
            <p>
              Bạn có chắc chắn muốn gửi duyệt lại sản phẩm{' '}
              <strong>{` ${record?.inventory?.code} ${record?.inventory?.name ? ' - ' + record?.inventory?.name : ''} `}</strong>
              không?
            </p>
          ),
          submitText: 'Đồng ý',
          closeText: messages['common.cancel'] as string,
          handleClose: () => {
            setOpen(false);
          },
          handleSubmit: async () => {
            const action = SalesTransactionAction.SEND_APPROVAL;
            const code = record?.code;
            const payload = {
              action,
              code,
            };
            const res: any = await dispatch(onUpdateTransactionStatus(payload));
            if (res) {
              setSearchParams({
                ...searchParams,
                page: 1,
              });
            }
            setOpen(false);
          },
          width: 480,
        });
        setOpen(true);
        break;
      }
      case SalesTransactionAction.CANCEL_SEND_APPROVAL: {
        // Cancel approve
        setModalData({
          title: `Thông báo`,
          description: (
            <p>
              Bạn có chắc chắn muốn hủy gửi duyệt sản phẩm{' '}
              <strong>{`${record?.inventory?.code} - ${record?.inventory?.name} `}</strong>
              không?
            </p>
          ),
          submitText: 'Đồng ý',
          closeText: messages['common.cancel'] as string,
          handleClose: () => {
            setOpen(false);
          },
          handleSubmit: async () => {
            const action = SalesTransactionAction.CANCEL_SEND_APPROVAL;
            const code = record?.code;
            const payload = {
              action,
              code,
            };
            const res: any = await dispatch(onUpdateTransactionStatus(payload));
            if (res) {
              setSearchParams({
                ...searchParams,
                page: 1,
              });
            }
            setOpen(false);
          },
          width: 480,
        });
        setOpen(true);
        break;
      }
      case SalesTransactionAction.ADMIN_INREVIEW: {
        // Inreview
        setModalData({
          title: `Thông báo`,
          description: (
            <p>
              Bạn có chắc chắn muốn kiểm duyệt sản phẩm{' '}
              <strong>{`${record?.inventory?.code} - ${record?.inventory?.name} `}</strong>
              không?
            </p>
          ),
          submitText: 'Đồng ý',
          closeText: messages['common.cancel'] as string,
          handleClose: () => {
            setOpen(false);
          },
          handleSubmit: async () => {
            const action = SalesTransactionAction.ADMIN_INREVIEW;
            const code = record?.code;
            const payload = {
              action,
              code,
            };
            const res: any = await dispatch(
              onAdminApproveStatusInventoryInSalesProgram(payload),
            );
            if (res) {
              setSearchParams({
                ...searchParams,
                page: 1,
              });
            }
            setOpen(false);
          },
          width: 480,
        });
        setOpen(true);
        break;
      }
      case SalesTransactionAction.ADMIN_ACCEPT: {
        // ADMIN ACCEPT
        setModalData({
          title: `Thông báo`,
          description: (
            <p>
              Bạn có chắc chắn muốn duyệt sản phẩm{' '}
              <strong>{`${record?.inventory?.code} - ${record?.inventory?.name} `}</strong>
              không?
            </p>
          ),
          submitText: 'Đồng ý',
          closeText: messages['common.cancel'] as string,
          handleClose: () => {
            setOpen(false);
          },
          handleSubmit: async () => {
            const action = SalesTransactionAction.ADMIN_ACCEPT;
            const code = record?.code;
            const payload = {
              action,
              code,
            };
            const res: any = await dispatch(
              onAdminApproveStatusInventoryInSalesProgram(payload),
            );
            if (res) {
              setSearchParams({
                ...searchParams,
                page: 1,
              });
            }
            setOpen(false);
          },
          width: 480,
        });
        setOpen(true);
        break;
      }
      case SalesTransactionAction.ENROLL: {
        // Enroll transaction
        setModalData({
          title: `Thông báo`,
          description: (
            <p>
              Bạn có chắc chắn muốn tham gia giao dịch{' '}
              <strong>{`${record?.inventory?.code} - ${record?.inventory?.name} `}</strong>
              không?
            </p>
          ),
          submitText: 'Đồng ý',
          closeText: messages['common.cancel'] as string,
          handleClose: () => {
            setOpen(false);
          },
          handleSubmit: async () => {
            const code = record?.code;
            const res: any = await dispatch(
              onEnrollInventorySalesProgram(code),
            );
            if (res) {
              setSearchParams({
                ...searchParams,
                page: 1,
              });
              setOpen(false);
            }
          },
          width: 480,
        });
        setOpen(true);
        break;
      }
      case SalesTransactionAction.ADMIN_REJECT: {
        // Reject transaction
        setModalData({
          title: `Thông báo`,
          description: <RejectInventory form={form} />,
          submitText: 'Đồng ý',
          closeText: messages['common.cancel'] as string,
          handleClose: () => {
            setOpen(false);
          },
          handleSubmit: async () => {
            const { reason } = form.getFieldsValue();
            const action = SalesTransactionAction.ADMIN_REJECT;
            const code = record?.code;
            const payload = {
              action,
              code,
              reason,
            };
            const res: any = await dispatch(
              onAdminApproveStatusInventoryInSalesProgram(payload),
            );
            if (res) {
              setSearchParams({
                ...searchParams,
                page: 1,
              });
            }
            setOpen(false);
            // TODO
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

  const handleChangeSearchParams = (values: any) => {
    setSearchParams({
      ...searchParams,
      ...values,
    });
  };
  return {
    permission,
    isSearchAll,
    total,
    columns,
    loading,
    dataSource,
    handleChangeSearchParams,
    currentPage,
    setCurrentPage,
    open,
    setOpen,
    modalData,
    info,
    setInfo,
    isOpenConfirmTransaction,
    setIsOpenConfirmTransaction,
  };
};
export default useSalesProgramDetailTable;

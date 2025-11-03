import { Form, Menu, Tooltip } from 'antd';
import { useState } from 'react';
import { useIntl } from 'react-intl';
import { useDispatch, useSelector } from 'react-redux';
import { AppState } from '@auth0/auth0-react';
import { AiOutlineEllipsis } from 'react-icons/ai';

import IntlMessages from '@crema/utility/IntlMessages';
import AppTable from 'components/atoms/AppTable';
import AppText from 'components/atoms/AppText';
import { pageSize } from 'shared/constants/AppConst';
import { getDateTimeString } from 'utils/DateHelper';
import { InventoriesPermission } from 'shared/constants/AppPermission';
import { InventoriesAction } from 'shared/constants/AppActions';
import AppControlAction from 'components/atoms/AppControlAction';
import AppPopover from 'components/atoms/AppPopover';
import AppModalV3, { AppModalProps } from 'components/molecules/AppModalV3';
import { InventoryApprovalType } from 'components/organism/Inventories/InventoriesPanel/types';
import {
  onDeleteInventory,
  onSendApprovalInventory,
} from 'redux/actions/Inventory';
import InventoryViewDetail from 'components/organism/Inventories/InventoryViewDetail';
import AppTitleLable from 'components/atoms/AppTitleLable';
import AppTag from 'components/atoms/AppTag';
import { SHOW_MESSAGE } from 'types/actions/Common.action';
import InventoriesRejectApprove from 'components/organism/Inventories/InventoriesRejectApprove';
import { ActionType } from 'shared/constants/AppVariables';
import InventoriesSendApprove from 'components/organism/Inventories/InventoriesSendApprove';
import InventoriesChangeReviewer from 'components/organism/Inventories/InventoriesChangeReviewer';
import useResize from 'hook/useResize';
import useViewportHeight from 'hook/useViewportHeight';

import ProductAddAndUpdate from '../ProductAddAndUpdate';

type CardSalesProps = {
  total: number;
  loading: boolean;
  dataSource: Array<any>;
  currentPage: number;
  setCurrentPage: (page: number) => void;
  searchParams: any;
  handleChangeSearchParams: (searchParams: any) => void;
  searchWithDefaultValues?: boolean;
};
const ProductTable = (props: CardSalesProps) => {
  const {
    total,
    loading,
    dataSource,
    currentPage,
    setCurrentPage,
    searchParams,
    handleChangeSearchParams,
    searchWithDefaultValues,
  } = props;
  const isMobile = useResize(767);
  const [form] = Form.useForm();
  const dispatch = useDispatch();
  const { messages } = useIntl();
  const viewPort = useViewportHeight();
  const { menuPermissions } = useSelector<AppState, AppState['auth']>(
    ({ auth }) => auth,
  );
  const permission = menuPermissions['products'];
  const [modalProps, setModalProps] = useState<AppModalProps>({});
  const [info, setInfo] = useState({
    type: ActionType.EDIT,
    record: null,
    action: () => {},
  });
  const [open, setOpen] = useState(false);

  const handleChangeModalProps = (value: AppModalProps): void => {
    setModalProps((prev) => ({ ...prev, ...value }));
  };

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
            isTabContent: true,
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

        break;
      }
      case InventoriesAction.EDIT: {
        // Edit inventory
        setInfo({
          type: ActionType.EDIT,
          record: record,
          action: () => {
            setOpen(false);
            handleChangeSearchParams({
              ...searchParams,
            });
          },
        });
        setOpen(true);
        break;
      }
      case InventoriesAction.DELETE: {
        // Delete inventory
        setModalProps({
          open: true,
          title: messages['common.submit'] as string,
          children: (
            <span>
              Bạn có chắc chắn muốn xóa sản phẩm{' '}
              <strong>{`${record?.code} - ${record?.name} `}</strong>
              không?
            </span>
          ),
          okText: messages['common.agree'] as string,
          cancelText: messages['common.cancel'] as string,
          onOk: async () => {
            await dispatch(onDeleteInventory(record?.code));
            setModalProps((prev) => ({ ...prev, open: false }));
            handleChangeSearchParams({
              page: 1,
            });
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
            handleChangeSearchParams({
              ...searchParams,
            });
          },
          okText: messages['common.agree'] as string,
          cancelText: messages['common.cancel'] as string,
        });
        break;
      }
      case InventoriesAction.CHANGE_REVIEWER: {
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
            handleChangeModalProps({ confirmLoading: true });
            const reqParams = {
              code: record?.code,
              status: InventoryApprovalType.SEND_APPROVAL,
              employeeCode: formData?.employeeCode,
            };
            await dispatch(onSendApprovalInventory(reqParams));
            handleChangeModalProps({ confirmLoading: false, open: false });
            // Ngày 27/9: Chuyển từ refresh về trang 1 sang giữ ở trang hiện tại
            handleChangeSearchParams({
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
            <span>
              Bạn có chắc chắn muốn duyệt sản phẩm
              <strong>{` ${record?.productCode} ${record?.name ? ' - ' + record?.name : ''} `}</strong>
              không?
            </span>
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
            handleChangeSearchParams({
              ...searchParams,
            });
            handleChangeModalProps({ confirmLoading: false, open: false });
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
            handleChangeSearchParams({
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
            <span>
              Bạn có chắc chắn muốn thêm sản phẩm{' '}
              <strong>{` ${record?.productCode} ${record?.name ? ' - ' + record?.name : ''} `}</strong>
              vào giỏ hàng không?
            </span>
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
            handleChangeSearchParams({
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
  const columns: any = [
    {
      title: 'STT',
      dataIndex: 'index',
      key: 'index',
      align: 'center',
      width: 80,
      fixed: 'left',
    },
    {
      title: messages['common.code'] as string,
      dataIndex: 'code',
      key: 'code',
      width: 80,
      fixed: 'left',
      render: (_: any, record: any) => {
        const key = record?.key;
        return (
          <Tooltip title={key} style={{ textAlign: 'left' }}>
            <AppText ellipsis>{key}</AppText>
          </Tooltip>
        );
      },
    },
    {
      title: messages['common.productCode'] as string,
      dataIndex: 'productCode',
      key: 'productCode',
      width: 150,
      fixed: 'left',
      render: (_: any, record: any) => {
        const productCode = record?.productCode;
        return (
          <Tooltip title={productCode} style={{ textAlign: 'left' }}>
            <AppText ellipsis>{productCode}</AppText>
          </Tooltip>
        );
      },
    },
    {
      title: messages['common.productName'] as string,
      dataIndex: 'name',
      key: 'name',
      width: 150,
      fixed: 'left',
      render: (_: any, record: any) => {
        const name = record?.name;
        return (
          <Tooltip title={name} style={{ textAlign: 'left' }}>
            <AppText ellipsis>{name}</AppText>
          </Tooltip>
        );
      },
    },
    {
      title: messages['common.price'] as string,
      dataIndex: 'priceText',
      key: 'priceText',
      width: 80,
      render: (_: any, record: any) => {
        const priceText = record?.priceText;
        return (
          <Tooltip title={priceText} style={{ textAlign: 'left' }}>
            <AppText ellipsis>{priceText}</AppText>
          </Tooltip>
        );
      },
    },
    {
      title: messages['common.warehouse'] as string,
      dataIndex: 'warehouse',
      key: 'warehouse',
      width: 200,
      render: (_: any, record: any) => {
        const warehouse = record?.inventoryWarehouse?.name;
        return (
          <Tooltip title={warehouse} style={{ textAlign: 'left' }}>
            <AppText ellipsis>{warehouse}</AppText>
          </Tooltip>
        );
      },
    },
    {
      title: 'Biểu mẫu',
      dataIndex: 'form',
      key: 'form',
      width: 150,
      render: (_: any, record: any) => {
        const form = record?.inventoryWarehouse?.form?.name;
        return (
          <Tooltip title={form} style={{ textAlign: 'left' }}>
            <AppText ellipsis>{form}</AppText>
          </Tooltip>
        );
      },
    },
    {
      title: 'Trạng thái',
      dataIndex: 'status',
      key: 'status',
      width: 120,
      render: (_: any, record: any) => {
        const name = record?.approveStatus?.name;
        const color = record?.approveStatus?.color;
        return (
          <AppTag title={name ?? 'Trống'} color={`${color ?? 'bdbdbd'}`} />
        );
      },
    },
    {
      title: messages['common.creator'] as string,
      dataIndex: 'creator',
      key: 'creator',
      width: 150,
      render: (_: any, record: any) => {
        const creator = record?.createdBy?.name;
        return (
          <Tooltip title={creator} style={{ textAlign: 'left' }}>
            <AppText ellipsis>{creator}</AppText>
          </Tooltip>
        );
      },
    },
    {
      title: messages['common.createdDate'] as string,
      dataIndex: 'createdDate',
      key: 'createdDate',
      width: 150,
      render: (_, record) => {
        return (
          <Tooltip title={record?.createdDate ?? ''}>
            <AppText ellipsis>{getDateTimeString(record?.createdDate)}</AppText>
          </Tooltip>
        );
      },
    },
    {
      title: 'Thao tác',
      key: 'action',
      width: 100,
      align: 'center',
      render: (_: any, record: any) => {
        const actionsEnable: Array<string> = record?.actionsEnable || [];
        const waitingForApprove: boolean = record?.approveStatus?.code === '2';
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
              {permission?.includes(InventoriesPermission.SEND_APPROVAL) &&
                waitingForApprove && (
                  <Menu.Item
                    key={InventoriesAction.CHANGE_REVIEWER}
                    disabled={
                      !actionsEnable?.includes(InventoriesAction.SEND_APPROVE)
                    }
                  >
                    <AppControlAction variant="change-reviewer" />
                    <IntlMessages id="common.changeReviewer" />
                  </Menu.Item>
                )}
            </Menu>
          </div>
        );
        return (
          <AppPopover content={content} placement="bottomRight">
            <AiOutlineEllipsis
              onClick={(e) => e.stopPropagation()}
              style={{ cursor: 'pointer', fontSize: '22px' }}
            />
          </AppPopover>
        );
      },
      fixed: 'right',
    },
  ];

  const handleDoubleClickRow = (record) => {
    handleAction(InventoriesAction.VIEW_DETAIL, record);
  };
  return (
    <>
      <AppModalV3 {...modalProps} />
      <ProductAddAndUpdate info={info} open={open} setOpen={setOpen} />
      <AppTable
        bordered={false}
        total={total}
        columns={columns}
        dataSource={dataSource}
        loading={loading}
        current={currentPage}
        setCurrent={setCurrentPage}
        pageSize={pageSize.DEFAULT}
        handleChangePage={handleChangeSearchParams}
        handleDoubleClickRow={handleDoubleClickRow}
        scroll={{
          x: 1000,
          y: !isMobile
            ? 'calc(100vh - 265px)'
            : total <= 20
              ? `${viewPort - 216}px`
              : `${viewPort - 267}px`,
        }}
        searchWithDefaultValues={searchWithDefaultValues}
      />
    </>
  );
};

export default ProductTable;

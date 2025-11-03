import { Menu, message, Tooltip } from 'antd';
import { useState } from 'react';
import { useIntl } from 'react-intl';
import { useDispatch, useSelector } from 'react-redux';
import { AppState } from '@auth0/auth0-react';
import { AiOutlineEllipsis } from 'react-icons/ai';
import { over } from 'lodash';

import IntlMessages from '@crema/utility/IntlMessages';
import AppTable from 'components/atoms/AppTable';
import AppText from 'components/atoms/AppText';
import { pageSize } from 'shared/constants/AppConst';
import { getDateTimeString } from 'utils/DateHelper';
import {
  CartPermission,
  InventoriesPermission,
  TaskPermission,
} from 'shared/constants/AppPermission';
import { CartAction, InventoriesAction } from 'shared/constants/AppActions';
import AppControlAction from 'components/atoms/AppControlAction';
import { ActionType, TaskAction } from 'shared/constants/AppVariables';
import AppPopover from 'components/atoms/AppPopover';
import AppModalV3, { AppModalProps } from 'components/molecules/AppModalV3';
import AppParagraph from 'components/atoms/AppPharagraph';
import { InventoryApprovalType } from 'components/organism/Inventories/InventoriesPanel/types';
import {
  onGetInventoryDetailByCode,
  onSendApprovalInventory,
} from 'redux/actions/Inventory';
import InventoryViewDetail from 'components/organism/Inventories/InventoryViewDetail';
import AppTitleLable from 'components/atoms/AppTitleLable';
import TaskModal from 'components/organism/Task/TaskModal';
import useResize from 'hook/useResize';
import useViewportHeight from 'hook/useViewportHeight';

import InterestedCustomersModal from '../CartModal/InterestedCustomersModal';
import CartdPostNews from '../CardPostNews';

type CardSalesProps = {
  total: number;
  loading: boolean;
  dataSource: Array<any>;
  currentPage: number;
  setCurrentPage: (page: number) => void;
  searchParams: any;
  handleChangeSearchParams: (searchParams: any) => void;
  searchWithDefaultValues: boolean;
};
const CardSales = (props: CardSalesProps) => {
  const {
    total,
    loading,
    dataSource,
    currentPage,
    setCurrentPage,
    handleChangeSearchParams,
    searchWithDefaultValues,
  } = props;
  const isMobile = useResize(767);
  const viewPort = useViewportHeight();
  const dispatch = useDispatch();
  const { messages } = useIntl();
  const { menuPermissions, currentUser } = useSelector<
    AppState,
    AppState['auth']
  >(({ auth }) => auth);
  const inventoriesPermission = menuPermissions
    ? menuPermissions['products']
    : [];
  const cartPermission: Array<string> = menuPermissions
    ? menuPermissions['carts']
    : [];
  const taskPermission: Array<string> = menuPermissions
    ? menuPermissions['tasks']
    : [];
  const [info, setInfo] = useState<any>({
    action: () => {},
  });
  const [modalProps, setModalProps] = useState<AppModalProps>({});
  const [isOpenAddCustomerCartModal, setIsOpenAddCustomerCartModal] =
    useState(false);
  const [isOpenAddTaskCartModal, setIsOpenAddTaskCartModal] = useState(false);

  const handleAction = async (action: string, record: any) => {
    switch (action) {
      case InventoriesAction.VIEW_DETAIL: {
        setModalProps({
          open: true,
          children: <InventoryViewDetail inventoryRecord={record} />,
          title: (
            <AppTitleLable
              title={'common.inventoryInfo'}
              recordTitle={record?.code}
            />
          ),
          okText: 'Đóng',
          onOk: () => setModalProps((prev) => ({ ...prev, open: false })),
          onCancel: () => setModalProps((prev) => ({ ...prev, open: false })),
          onClosable: () => setModalProps((prev) => ({ ...prev, open: false })),
          isFullScreen: true,
          styles: {
            body: {
              overflow: 'hidden',
              height: `${viewPort - 144}px`,
            },
          },
        });

        break;
      }
      case CartAction.REMOVE_FROM_CART: {
        const totalCustomersInterested = record?.totalCustomersInterested || 0;
        const hasInterestedCustomer = Number(totalCustomersInterested) > 0;
        let children;
        if (!hasInterestedCustomer) {
          children = (
            <AppParagraph>
              Bạn có chắc chắn muốn xóa sản phẩm{' '}
              <strong>{`${record?.code} ${record?.name ? ' - ' + record?.name : ''} `}</strong>{' '}
              ra khỏi giỏ hàng không?
            </AppParagraph>
          );
        } else {
          children = (
            <AppParagraph>
              <strong>{`${record?.code} ${record?.name ? ' - ' + record?.name : ''} `}</strong>{' '}
              đã có khách hàng quan tâm, bạn chắc chắn muốn xóa ra khỏi giỏ
              hàng?
            </AppParagraph>
          );
        }
        setModalProps({
          open: true,
          children: children,
          title: <IntlMessages id="common.submit" />,
          onOk: async () => {
            setModalProps((prev) => ({ ...prev, confirmLoading: true }));
            const reqParams = {
              code: record?.code,
              status: InventoryApprovalType.OUT_CART,
            };
            await dispatch(onSendApprovalInventory(reqParams));
            handleChangeSearchParams({
              page: 1,
            });
            setModalProps((prev) => ({
              ...prev,
              open: false,
              confirmLoading: false,
            }));
          },
          onCancel: () => setModalProps((prev) => ({ ...prev, open: false })),
          onClosable: () => setModalProps((prev) => ({ ...prev, open: false })),
          okText: messages['common.agree'] as string,
          cancelText: messages['common.cancel'] as string,
          disabled: false,
        });
        break;
      }

      case CartAction.ADD_CUSTOMER: {
        const info = {
          record: record,
          action: () => {
            setIsOpenAddCustomerCartModal(false);
            handleChangeSearchParams({
              page: 1,
            });
          },
        };
        setInfo(info);
        setIsOpenAddCustomerCartModal(true);
        break;
      }
      case TaskAction.ADD: {
        const code = record?.code;
        const res: any = await dispatch(onGetInventoryDetailByCode(code, true));
        const inventories = res ? [{ label: res.name, value: res.code }] : [];
        const lanesInfo = {
          inventories,
        };
        const info = {
          action: () => {
            setIsOpenAddTaskCartModal(false);
          },
          type: ActionType.ADD,
          lanesInfo: lanesInfo,
        };
        setInfo(info);
        setIsOpenAddTaskCartModal(true);
        break;
      }
      case CartAction.POST_NEWS: {
        setModalProps({
          open: true,
          children: <CartdPostNews record={record} />,
          title: <AppTitleLable title={'Mã QR tin đăng'} />,
          onOk: () => setModalProps((prev) => ({ ...prev, open: false })),
          onCancel: () => setModalProps((prev) => ({ ...prev, open: false })),
          onClosable: () => setModalProps((prev) => ({ ...prev, open: false })),
          styles: {
            body: {
              minHeight: '385px',
            },
          },
          isFullScreen: false,
          footer: null,
          width: 480,
        });
        break;
      }

      default:
        break;
    }
  };
  const columns: any = [
    {
      title: 'STT',
      dataIndex: 'index',
      key: 'index',
      align: 'center',
      width: 50,
      fixed: 'left',
    },
    {
      title: messages['common.code'] as string,
      dataIndex: 'code',
      key: 'code',
      width: 100,
      fixed: 'left',
      render: (_: any, record: any) => {
        const code = record?.key;
        return (
          <Tooltip title={code} style={{ textAlign: 'left' }}>
            <AppText ellipsis>{code}</AppText>
          </Tooltip>
        );
      },
    },
    {
      title: messages['common.productCode'] as string,
      dataIndex: 'productCode',
      key: 'productCode',
      width: 120,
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
      title: messages['common.interestedCustomers'] as string,
      dataIndex: 'totalCustomersInterested',
      key: 'totalCustomersInterested',
      width: 180,
      render: (_: any, record: any) => {
        const text = record?.totalCustomersInterested || 0;
        return (
          <Tooltip title={text} style={{ textAlign: 'left' }}>
            <AppText ellipsis>{text}</AppText>
          </Tooltip>
        );
      },
    },
    {
      title: messages['common.relatedTasks'] as string,
      dataIndex: 'totalTasksRelated',
      key: 'totalTasksRelated',
      width: 160,
      render: (_: any, record: any) => {
        const text = record?.totalTasksRelated || 0;
        return (
          <Tooltip title={text} style={{ textAlign: 'left' }}>
            <AppText ellipsis>{text}</AppText>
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
      width: 170,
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
      title: 'Người thêm vào giỏ',
      dataIndex: 'addToCartBy',
      key: 'addToCartBy',
      width: 170,
      render: (_: any, record: any) => {
        const name = record?.addToCartBy?.name;
        return (
          <Tooltip title={name} style={{ textAlign: 'left' }}>
            <AppText ellipsis>{name}</AppText>
          </Tooltip>
        );
      },
    },
    {
      title: 'Ngày thêm vào giỏ',
      dataIndex: 'addToCartDate',
      key: 'addToCartDate',
      width: 170,
      render: (_: any, record: any) => {
        const addToCartDate = record?.addToCartDate;
        return (
          <Tooltip title={addToCartDate} style={{ textAlign: 'left' }}>
            <AppParagraph ellipsis>
              {getDateTimeString(addToCartDate)}
            </AppParagraph>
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
        const content = (
          <div>
            <Menu
              className="popover-menu"
              onClick={(e) => {
                e.domEvent.stopPropagation();
                handleAction(e.key, record);
              }}
            >
              {inventoriesPermission?.includes(
                InventoriesPermission.VIEW_DETAIL,
              ) && (
                <Menu.Item key={InventoriesAction.VIEW_DETAIL}>
                  <AppControlAction variant="view" />
                  <IntlMessages id="common.viewDetailTask" />
                </Menu.Item>
              )}
              {cartPermission?.includes(CartPermission.REMOVE_FROM_CART) && (
                <Menu.Item key={CartAction.REMOVE_FROM_CART}>
                  <AppControlAction variant="remove-from-cart" />
                  <IntlMessages id="common.removeFromCart" />
                </Menu.Item>
              )}
              {cartPermission?.includes(CartPermission.ADD_CUSTOMER) && (
                <Menu.Item key={CartAction.ADD_CUSTOMER}>
                  <AppControlAction variant="add" />
                  <IntlMessages id="common.addInterestedCustomer" />
                </Menu.Item>
              )}
              {taskPermission?.includes(TaskPermission.ADD) && (
                <Menu.Item key={TaskAction.ADD}>
                  <AppControlAction variant="add" />
                  <IntlMessages id="common.addRelatedTask" />
                </Menu.Item>
              )}
              {record?.isVarsConnectForm && (
                <Menu.Item key={CartAction.POST_NEWS}>
                  <AppControlAction variant="post-new" />
                  <IntlMessages id="Đăng tin VARs Connect" />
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
      fixed: 'right',
    },
  ];

  const handleDoubleClickRow = (record) => {
    handleAction(InventoriesAction.VIEW_DETAIL, record);
  };

  return (
    <>
      <AppModalV3 {...modalProps} />
      <InterestedCustomersModal
        info={info}
        isOpen={isOpenAddCustomerCartModal}
        setIsOpen={setIsOpenAddCustomerCartModal}
      />
      <TaskModal
        info={info}
        isOpen={isOpenAddTaskCartModal}
        setIsOpen={setIsOpenAddTaskCartModal}
      />
      <AppTable
        total={total}
        columns={columns}
        dataSource={dataSource}
        loading={loading}
        current={currentPage}
        setCurrent={setCurrentPage}
        pageSize={pageSize.DEFAULT}
        handleChangePage={handleChangeSearchParams}
        handleDoubleClickRow={handleDoubleClickRow}
        searchWithDefaultValues={searchWithDefaultValues}
        scroll={{
          x: 1000,
          y: !isMobile
            ? 'calc(100vh - 265px)'
            : total <= 20
              ? `${viewPort - 216}px`
              : `${viewPort - 267}px`,
        }}
      />
    </>
  );
};

export default CardSales;

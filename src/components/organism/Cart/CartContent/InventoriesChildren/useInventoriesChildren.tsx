import { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useIntl } from 'react-intl';
import { AppState } from '@auth0/auth0-react';
import { message } from 'antd';

import AppTitleLable from 'components/atoms/AppTitleLable';
import { AppModalProps } from 'components/molecules/AppModalV3';
import InventoryViewDetail from 'components/organism/Inventories/InventoryViewDetail';
import { onGetCartInventoryDetail } from 'redux/actions/Cart';
import {
  onCheckInventoriesAccess,
  onGetInventoryDetailByCode,
  onSendApprovalInventory,
} from 'redux/actions/Inventory';
import { pageSize } from 'shared/constants/AppConst';
import { ActionType, TaskAction } from 'shared/constants/AppVariables';
import { CartAction, InventoriesAction } from 'shared/constants/AppActions';
import AppParagraph from 'components/atoms/AppPharagraph';
import IntlMessages from '@crema/utility/IntlMessages';
import { InventoryApprovalType } from 'components/organism/Inventories/InventoriesPanel/types';
import { APP_MESSAGE } from 'shared/constants/AppMessage';

import CartdPostNews from '../../CardPostNews';

const useInventoriesChildren = (
  activePanel: string,
  cartType: any,
  warehouse: any,
  filterSearchParams: any,
) => {
  const { menuPermissions, currentUser } = useSelector<
    AppState,
    AppState['auth']
  >(({ auth }) => auth);
  const dispatch = useDispatch();
  const { messages } = useIntl();
  const [info, setInfo] = useState<any>(null);
  const [isOpenCartModal, setIsOpenCartModal] = useState(false);
  const [isOpenAddCustomerCartModal, setIsOpenAddCustomerCartModal] =
    useState(false);
  const [isOpenAddTaskCartModal, setIsOpenAddTaskCartModal] = useState(false);
  const [total, setTotal] = useState(0);
  const [page, setPage] = useState(1);
  const [loading, setLoading] = useState(false);
  const [searchParams, setSearchParams] = useState({
    page: 1,
    pageSize: pageSize.CART,
    isAlphabet: true,
  });
  const [inventories, setInventories] = useState<Array<any>>([]);
  const [modalProps, setModalProps] = useState<AppModalProps>({
    open: false,
  });

  const fetchCartInventoryDetail = async (
    warehouseCode: string,
    cartTypeCode: string,
  ) => {
    setLoading(true);
    const payload = {
      ...filterSearchParams,
      ...searchParams,
      inventoryWarehouseCode: warehouseCode,
      types: cartTypeCode,
    };
    const res: any = await dispatch(onGetCartInventoryDetail(payload));
    const elements = res?.elements || [];
    setInventories(elements);
    setPage(res?.currentPage || 1);
    setTotal(res?.total || 0);
    setLoading(false);
  };

  useEffect(() => {
    const cartTypeCode = cartType?.code;
    if (cartTypeCode == activePanel) {
      const warehouseCode = warehouse?.code;
      fetchCartInventoryDetail(warehouseCode, cartTypeCode);
    }
  }, [activePanel, searchParams, filterSearchParams]);

  const handleChangePage = (e: any) => {
    setSearchParams({ ...searchParams, page: e });
  };

  const handleAction = async (key: any, record: any, warehouse: any) => {
    switch (key) {
      case InventoriesAction.VIEW_DETAIL: {
        const req = {
          shopId: currentUser?.currentLoginShop?.id,
          code: record?.code,
        };
        const res: any = await onCheckInventoriesAccess(req);
        if (res?.code == '200') {
          const code = record?.code;
          const inventory: any = await dispatch(
            onGetInventoryDetailByCode(code, true),
          );
          setModalProps({
            open: true,
            children: <InventoryViewDetail inventoryRecord={inventory} />,
            title: (
              <AppTitleLable
                title={'common.inventoryInfo'}
                recordTitle={record?.code}
              />
            ),
            okText: 'Đóng',
            onOk: () => setModalProps((prev) => ({ ...prev, open: false })),
            onCancel: () => setModalProps((prev) => ({ ...prev, open: false })),
            onClosable: () =>
              setModalProps((prev) => ({ ...prev, open: false })),
            isFullScreen: true,
          });
        } else {
          const messages = res?.message || APP_MESSAGE.NO_ACCESS;
          message.error(messages);
        }
        break;
      }
      case CartAction.ADD_CUSTOMER: {
        const info = {
          record: record,
          action: () => {
            setIsOpenAddCustomerCartModal(false);
            handleChangePage(1);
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
        const projectInfo = warehouse?.project
          ? { label: warehouse.project.name, value: warehouse.project.code }
          : null;
        const lanesInfo = {
          inventories,
          project: projectInfo,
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
          isFullScreen: false,
          footer: null,
          width: 480,
        });
        break;
      }
      case InventoriesAction.REMOVE_FROM_CART: {
        const customersInterested = record?.customersInterested || [];
        const hasCustomerInterested = customersInterested?.length > 0;
        let children;
        if (!hasCustomerInterested) {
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
            handleChangePage(1);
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
      default:
        break;
    }
  };
  return {
    modalProps,
    loading,
    page,
    total,
    inventories,
    handleChangePage,
    info,
    isOpenCartModal,
    setIsOpenCartModal,
    isOpenAddCustomerCartModal,
    setIsOpenAddCustomerCartModal,
    isOpenAddTaskCartModal,
    setIsOpenAddTaskCartModal,
    handleAction,
  };
};
export default useInventoriesChildren;

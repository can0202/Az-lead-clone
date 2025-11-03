import { Card, Col, Menu, Row, Tooltip } from 'antd';
import Image from 'next/image';
import { useDispatch, useSelector } from 'react-redux';
import { AppState } from '@auth0/auth0-react';
import { MoreOutlined } from '@ant-design/icons';

import AppPagination from 'components/atoms/AppPagination';
import AppLoaderInline from '@crema/components/AppLoaderInline';
import {
  CartPermission,
  InventoriesPermission,
  TaskPermission,
} from 'shared/constants/AppPermission';
import AppControlAction from 'components/atoms/AppControlAction';
import IntlMessages from '@crema/utility/IntlMessages';
import TaskModal from 'components/organism/Task/TaskModal';
import { hex2rgba, TaskAction } from 'shared/constants/AppVariables';
import AppText from 'components/atoms/AppText';
import PriceIcon from 'assets/cart/price.svg';
import UserIcon from 'assets/cart/user.svg';
import { SHOW_MESSAGE } from 'types/actions/Common.action';
import AppPopover from 'components/atoms/AppPopover';
import { pageSize } from 'shared/constants/AppConst';
import AppModalV3 from 'components/molecules/AppModalV3';
import labelImg from 'assets/icon/documents_label.png';
import { CartAction, InventoriesAction } from 'shared/constants/AppActions';

import InterestedCustomersModal from '../../CartModal/InterestedCustomersModal';
import useInventoriesChildren from './useInventoriesChildren';
import styles from './index.module.scss';

type PropsTypes = {
  activePanel: string;
  cartType: any;
  warehouse: any;
  searchParams: any;
};
const InventoriesChildren = (props: PropsTypes) => {
  const dispatch = useDispatch();
  const { menuPermissions } = useSelector<AppState, AppState['auth']>(
    ({ auth }) => auth,
  );
  const inventoriesPermission = menuPermissions
    ? menuPermissions['products']
    : [];
  const cartPermission: Array<string> = menuPermissions
    ? menuPermissions['carts']
    : [];
  const taskPermission: Array<string> = menuPermissions
    ? menuPermissions['tasks']
    : [];
  const { activePanel, cartType, warehouse, searchParams } = props;
  const {
    modalProps,
    loading,
    page,
    total,
    inventories,
    handleChangePage,
    info,
    isOpenAddCustomerCartModal,
    setIsOpenAddCustomerCartModal,
    isOpenAddTaskCartModal,
    setIsOpenAddTaskCartModal,
    handleAction,
  } = useInventoriesChildren(activePanel, cartType, warehouse, searchParams);

  return (
    <>
      <AppModalV3 {...modalProps} />
      {isOpenAddCustomerCartModal && (
        <InterestedCustomersModal
          info={info}
          isOpen={isOpenAddCustomerCartModal}
          setIsOpen={setIsOpenAddCustomerCartModal}
        />
      )}
      {isOpenAddTaskCartModal && (
        <TaskModal
          info={info}
          isOpen={isOpenAddTaskCartModal}
          setIsOpen={setIsOpenAddTaskCartModal}
        />
      )}
      <Row gutter={[10, 10]} style={{ margin: '10px 0' }}>
        {loading && <AppLoaderInline />}
        {inventories?.map((card) => (
          <Col key={card?.code} xs={24} sm={12} md={8} lg={6} xl={6} xxl={4}>
            <Card
              className={styles.cart_content_children_card}
              style={{ background: `${hex2rgba(card?.status?.color, 0.12)}` }}
              onClick={(e) => {
                if (
                  inventoriesPermission?.includes(
                    InventoriesPermission.VIEW_DETAIL,
                  )
                ) {
                  handleAction(InventoriesAction.VIEW_DETAIL, card, warehouse);
                } else {
                  e.stopPropagation();
                  const toastProps = {
                    type: 'error',
                    message: 'Thông báo',
                    description: 'Bạn không có quyền xem nội dung này.',
                  };
                  dispatch({ type: SHOW_MESSAGE, payload: toastProps });
                }
              }}
            >
              <Row gutter={[16, 12]}>
                <Col xs={24} className={styles.cart_content_children_card_name}>
                  <Row align={'middle'} justify={'space-between'}>
                    <Tooltip
                      title={`${card.productCode}${card?.name ? ' - ' + card?.name : ''}`}
                      overlayClassName="inventory-tooltip"
                    >
                      <Col
                        xs={20}
                        style={{
                          display: 'flex',
                          alignItems: 'center',
                          gap: 4,
                        }}
                      >
                        <img src={labelImg.src} alt="" />
                        <label>{`${card.productCode}${card?.name ? ' - ' + card?.name : ''}`}</label>
                      </Col>
                    </Tooltip>

                    <Col xs={4}>
                      <Row justify={'end'}>
                        <AppPopover
                          content={
                            <div style={{ display: 'flex' }}>
                              <Menu
                                className="popover-menu"
                                onClick={(e) => {
                                  e.domEvent.stopPropagation();
                                  handleAction(e.key, card, warehouse);
                                }}
                              >
                                {inventoriesPermission?.includes(
                                  InventoriesPermission.VIEW_DETAIL,
                                ) && (
                                  <Menu.Item
                                    key={InventoriesAction.VIEW_DETAIL}
                                  >
                                    <AppControlAction variant="view" />
                                    <IntlMessages id="common.viewDetailTask" />
                                  </Menu.Item>
                                )}
                                {cartPermission?.includes(
                                  CartPermission.ADD_CUSTOMER,
                                ) && (
                                  <Menu.Item key={CartAction.ADD_CUSTOMER}>
                                    <AppControlAction variant="add" />
                                    <IntlMessages id="common.addInterestedCustomer" />
                                  </Menu.Item>
                                )}
                                {taskPermission?.includes(
                                  TaskPermission.ADD,
                                ) && (
                                  <Menu.Item key={TaskAction.ADD}>
                                    <AppControlAction variant="add" />
                                    <IntlMessages id="common.addRelatedTask" />
                                  </Menu.Item>
                                )}
                                {card?.isVarsConnectForm && (
                                  <Menu.Item key={CartAction.POST_NEWS}>
                                    <AppControlAction variant="post-new" />
                                    <IntlMessages id="Đăng tin VARs Connect" />
                                  </Menu.Item>
                                )}
                                {cartPermission?.includes(
                                  CartPermission.REMOVE_FROM_CART,
                                ) && (
                                  <Menu.Item key={CartAction.REMOVE_FROM_CART}>
                                    <AppControlAction variant="remove-from-cart" />
                                    <IntlMessages id="common.removeFromCart" />
                                  </Menu.Item>
                                )}
                              </Menu>
                            </div>
                          }
                          placement="topLeft"
                        >
                          <MoreOutlined
                            onClick={(e) => e.stopPropagation()}
                            style={{
                              cursor: 'pointer',
                              fontSize: '18px',
                              lineHeight: '24px',
                            }}
                          />
                        </AppPopover>
                      </Row>
                    </Col>
                  </Row>
                </Col>
                <Col
                  xs={24}
                  className={styles.cart_content_children_card_number}
                >
                  <Row align={'middle'} justify={'space-between'} wrap={false}>
                    <Col style={{ display: 'flex', alignItems: 'center' }}>
                      <Image
                        src={PriceIcon}
                        alt=""
                        style={{ marginRight: '4px' }}
                      />
                      <Tooltip title={`${card?.priceText ?? 'Liên hệ'}`}>
                        <AppText
                          ellipsis
                        >{`${card?.priceText ?? 'Liên hệ'}`}</AppText>
                      </Tooltip>
                    </Col>
                    <Col style={{ display: 'flex', alignItems: 'center' }}>
                      <Image
                        src={UserIcon}
                        alt=""
                        style={{ marginRight: '4px' }}
                      />
                      <AppText>{`${card?.customersInterested?.length ?? 0}`}</AppText>
                    </Col>
                  </Row>
                </Col>
              </Row>
            </Card>
          </Col>
        ))}
      </Row>
      {total > 10 && (
        <div style={{ paddingBottom: '12px' }}>
          <AppPagination
            current={page}
            defaultPageSize={pageSize.CART}
            total={total}
            onChange={handleChangePage}
          />
        </div>
      )}
    </>
  );
};
export default InventoriesChildren;

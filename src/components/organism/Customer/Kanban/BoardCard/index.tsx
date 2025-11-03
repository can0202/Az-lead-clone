'use client';
import { Avatar, Card, Col, List, Menu, Row, Skeleton, Tooltip } from 'antd';
import { memo, useState } from 'react';
import clsx from 'clsx';
import Image from 'next/image';
import { useDispatch } from 'react-redux';

import { CustomerPermission } from 'shared/constants/AppPermission';
import AppTag from 'components/atoms/AppTag';
import MoneyBag from 'assets/customer/money-bag.svg';
// import PinActive from 'assets/task/pin-active.svg';
import PinActive from 'assets/task/pin-active-pro.svg';
// import Pin from 'assets/task/pin.svg';
import Pin from 'assets/customer/icon/Pin New.svg';
import EmailIcon from 'assets/customer/email.svg';
import LocationIcon from 'assets/customer/location.svg';
import PhoneIcon from 'assets/customer/phone.svg';
import AvatarGroupDisplay from 'components/molecules/AvatarGroupDisplay';
import IntlMessages from '@crema/utility/IntlMessages';
import AppControlAction from 'components/atoms/AppControlAction';
import { CustomerAction } from 'shared/constants/AppVariables';
import { SHOW_MESSAGE } from 'types/actions/Common.action';
import AppPopover from 'components/atoms/AppPopover';
import AppText from 'components/atoms/AppText';

import styles from './style.module.scss';

import 'ant-design-pro/dist/ant-design-pro.css';
// eslint-disable-next-line import/order
import AvatarRender from 'components/molecules/AvatarRender';

type PropsTypes = {
  card: any;
  permission: Array<string>;
  handleAction: (key: string, record: any, lanesInfo?: any) => void;
  handleUpdateStickyTask: (card: any) => void;
  showAction?: boolean;
};
const BoardCard = (props: PropsTypes) => {
  const dispatch = useDispatch();
  const { card, permission, handleAction, handleUpdateStickyTask, showAction } =
    props;
  const actionsEnable: Array<string> = card?.actionsEnable || [];
  const staffInCharges = card?.staffInCharges || [];
  const specialStaffInCharges = card?.specialStaffInCharges || [];
  const tags = card?.tags;
  const loading = card?.loading;
  const content = (
    <div style={{ display: 'flex' }}>
      <Menu
        className="popover-menu"
        onClick={(e) => {
          e.domEvent.stopPropagation();
          handleAction(e.key, card);
        }}
      >
        {actionsEnable?.includes(CustomerAction.VIEW_DETAIL) &&
          permission?.includes(CustomerPermission.VIEW_DETAIL) && (
            <Menu.Item key={CustomerAction.VIEW_DETAIL}>
              <AppControlAction variant="view" />
              <IntlMessages id="common.viewDetail" />
            </Menu.Item>
          )}
        {actionsEnable?.includes(CustomerAction.EDIT) &&
          permission?.includes(CustomerPermission.EDIT) && (
            <Menu.Item key={CustomerAction.EDIT}>
              <AppControlAction variant="edit" />
              <IntlMessages id="common.edit" />
            </Menu.Item>
          )}
        {permission?.includes(CustomerPermission?.ATTACH_STAFF) &&
          !(
            !permission?.includes(
              CustomerPermission?.UPDATE_SPECIAL_EMPLOYEE,
            ) && specialStaffInCharges.length > 0
          ) &&
          actionsEnable?.includes(CustomerAction.ATTACH_STAFF) && (
            <Menu.Item key={CustomerAction.ATTACH_STAFF}>
              <AppControlAction variant="assigner" />
              <IntlMessages id="common.assignStaffToBeInCharge" />
            </Menu.Item>
          )}
        {actionsEnable?.includes(CustomerAction.DELETE) &&
          permission?.includes(CustomerPermission.DELETE) && (
            <Menu.Item key={CustomerAction.DELETE}>
              <AppControlAction variant="delete" />
              <IntlMessages id="common.deleteCustomer" />
            </Menu.Item>
          )}
        {actionsEnable?.includes(CustomerAction.ADD_INVENTORY_INTERESTED) &&
          permission?.includes(CustomerPermission.ADD_INVENTORY_INTERESTED) && (
            <Menu.Item key={CustomerAction.ADD_INVENTORY_INTERESTED}>
              <AppControlAction variant="add" />
              <IntlMessages id="common.addInventoryInterested" />
            </Menu.Item>
          )}
        {/*  Đóng theo nghiệp vụ 279: Confirm với BA, ở kanban không có cập nhật trạng thái */}
        {/* {actionsEnable?.includes(CustomerAction.UPDATE_STATUS) &&
          permission?.includes(CustomerPermission.UPDATE_STATUS) && (
            <Menu.Item key={CustomerAction.UPDATE_STATUS}>
              <AppControlAction variant='edit' />
              <IntlMessages id='common.updateStatus' />
            </Menu.Item>
          )} */}
        {actionsEnable?.includes(CustomerAction.ATTACH_TAGS) &&
          permission?.includes(CustomerPermission.ATTACH_TAGS) && (
            <Menu.Item key={CustomerAction.ATTACH_TAGS}>
              <AppControlAction variant="tags" />
              <IntlMessages id="common.assignTags" />
            </Menu.Item>
          )}
      </Menu>
    </div>
  );
  const [isHover, setIsHover] = useState<boolean>(false);
  const handleClickCard = (e) => {
    if (
      permission.includes(CustomerPermission.VIEW_DETAIL) &&
      actionsEnable.includes(CustomerAction.VIEW_DETAIL)
    ) {
      handleAction(CustomerAction.VIEW_DETAIL, card);
    } else {
      const toastProps = {
        type: 'error',
        message: 'Thông báo',
        description: 'Bạn không có quyền xem nội dung này.',
      };
      dispatch({ type: SHOW_MESSAGE, payload: toastProps });
      e.stopPropagation();
    }
  };

  return (
    <Card
      bordered={false}
      className={clsx({
        [styles.board_card]: true,
        [styles.isExpired]: card?.isExpired,
        [styles.isHoverCard]: isHover,
      })}
      onDoubleClick={handleClickCard}
    >
      {loading ? (
        <Row gutter={[0, 10]}>
          <Col xs={24}>
            <Skeleton paragraph={{ rows: 2 }} active />
          </Col>
        </Row>
      ) : (
        <List
          className={styles.list}
          dataSource={[card]}
          renderItem={(item) => {
            const name = item?.name ?? '';
            const nameLength = name?.length ?? 0;
            return (
              <List.Item
                onMouseLeave={() => setIsHover(false)}
                onMouseOver={() => setIsHover(true)}
              >
                <List.Item.Meta
                  avatar={
                    <div className="item">
                      <AvatarRender
                        avatar={card?.avatar?.url}
                        name={item?.name}
                      />
                    </div>
                  }
                  title={
                    <>
                      <Row
                        style={{ width: '100%' }}
                        wrap={false}
                        gutter={[4, 4]}
                        align={'middle'}
                      >
                        <Col flex={'auto'}>
                          <Row wrap={false} gutter={[0, 4]} align={'middle'}>
                            <Col style={{ marginRight: 6 }}>
                              <AppText ellipsis style={{ color: '#5E6368' }}>
                                {card?.code}
                              </AppText>
                            </Col>
                            <Col flex={'auto'}>
                              <Tooltip
                                title={Number(nameLength) > 20 ? name : ''}
                              >
                                <AppText
                                  ellipsis
                                  style={{ color: '#121111', fontWeight: 500 }}
                                >
                                  {card?.name}
                                </AppText>
                              </Tooltip>
                            </Col>
                          </Row>
                        </Col>
                        {actionsEnable?.length > 0 &&
                          permission?.length > 0 &&
                          showAction && (
                            <Col
                              flex={'24px'}
                              className={styles.action}
                              style={{ height: 22, cursor: 'pointer' }}
                            >
                              {
                                <AppPopover
                                  zIndex={10}
                                  content={content}
                                  placement="rightBottom"
                                  className={'popover_action'}
                                >
                                  <svg
                                    xmlns="http://www.w3.org/2000/svg"
                                    width="20"
                                    height="20"
                                    viewBox="0 0 20 20"
                                    fill="none"
                                  >
                                    <path
                                      d="M11.25 15.4168C11.25 16.1072 10.6904 16.6668 10 16.6668C9.30964 16.6668 8.75 16.1072 8.75 15.4168C8.75 14.7265 9.30964 14.1668 10 14.1668C10.6904 14.1668 11.25 14.7265 11.25 15.4168Z"
                                      fill="#121111"
                                    />
                                    <path
                                      d="M11.25 10.0002C11.25 10.6905 10.6904 11.2502 10 11.2502C9.30964 11.2502 8.75 10.6905 8.75 10.0002C8.75 9.30981 9.30964 8.75016 10 8.75016C10.6904 8.75016 11.25 9.30981 11.25 10.0002Z"
                                      fill="#121111"
                                    />
                                    <path
                                      d="M11.25 4.5835C11.25 5.27385 10.6904 5.8335 10 5.8335C9.30964 5.8335 8.75 5.27385 8.75 4.5835C8.75 3.89314 9.30964 3.3335 10 3.3335C10.6904 3.3335 11.25 3.89314 11.25 4.5835Z"
                                      fill="#121111"
                                    />
                                  </svg>
                                </AppPopover>
                              }
                            </Col>
                          )}
                        <Col
                          flex={'24px'}
                          style={{ cursor: 'pointer' }}
                          onClick={(e) => {
                            e.stopPropagation();
                            handleUpdateStickyTask(card);
                          }}
                          className={
                            card?.isSticky ? styles.isSticky : styles.action
                          }
                        >
                          <Image
                            src={card?.isSticky ? PinActive : Pin}
                            width={24}
                            height={24}
                            alt=""
                            style={{ marginTop: -4 }}
                          />
                        </Col>
                      </Row>
                      <div className="icons">
                        <Tooltip
                          title={
                            <span style={{ letterSpacing: '1px' }}>
                              {card?.phone}
                            </span>
                          }
                        >
                          <Image
                            src={PhoneIcon}
                            alt="phone"
                            style={{
                              filter: `${card?.phone ? 'none' : 'opacity(0.5)'}`,
                              cursor: 'pointer',
                            }}
                          />
                        </Tooltip>
                        <Tooltip title={card?.location}>
                          <Image
                            src={LocationIcon}
                            alt="location"
                            style={{
                              filter: `${card?.location ? 'none' : 'opacity(0.5)'}`,
                              cursor: 'pointer',
                            }}
                          />
                        </Tooltip>
                        <Tooltip title={card?.email}>
                          <Image
                            src={EmailIcon}
                            alt="email"
                            style={{
                              filter: `${card?.email ? 'none' : 'opacity(0.5)'}`,
                              cursor: 'pointer',
                            }}
                          />
                        </Tooltip>
                      </div>
                    </>
                  }
                />
                {tags?.length && (
                  <div className={styles.tags}>
                    {tags?.map((tag) => (
                      <AppTag
                        className={styles.tag}
                        key={tag?.code}
                        color={tag?.color}
                        title={tag?.name}
                      />
                    ))}
                  </div>
                )}

                {staffInCharges?.length > 0 && card?.numberTask > 0 && (
                  <Row
                    gutter={[0, 8]}
                    align={'middle'}
                    justify={'space-between'}
                  >
                    {staffInCharges?.length > 0 && (
                      <Col>
                        <AvatarGroupDisplay
                          items={staffInCharges}
                          maxCount={5}
                        />
                      </Col>
                    )}

                    {card?.numberTask > 0 && (
                      <Col>
                        <Tooltip
                          title={`Công việc liên quan: ${card?.numberTask}`}
                        >
                          <div
                            style={{
                              display: 'flex',
                            }}
                          >
                            <Image
                              src={MoneyBag}
                              alt="Task Total"
                              style={{ cursor: 'pointer' }}
                            />
                            <p style={{ marginBottom: 0 }}>
                              {card?.numberTask ?? 0}
                            </p>
                          </div>
                        </Tooltip>
                      </Col>
                    )}
                  </Row>
                )}
              </List.Item>
            );
          }}
        />
      )}
    </Card>
  );
};

export default memo(BoardCard);

'use client';
import { Card, Col, Menu, Row, Skeleton } from 'antd';
import React, { memo } from 'react';
import clsx from 'clsx';
import Image from 'next/image';
import { useDispatch } from 'react-redux';

import { TaskPermission } from 'shared/constants/AppPermission';
import {
  getEndTimeString,
  getRangeTimeString,
  getStartTimeString,
} from 'utils/DateHelper';
import AvatarGroupDisplay from 'components/molecules/AvatarGroupDisplay';
import AppText from 'components/atoms/AppText';
import IntlMessages from '@crema/utility/IntlMessages';
import AppControlAction from 'components/atoms/AppControlAction';
import { TaskAction } from 'shared/constants/AppVariables';
import PinActive from 'assets/task/pin-active-pro.svg';
import Pin from 'assets/task/pin.svg';
import AppTag from 'components/atoms/AppTag';
import { SHOW_MESSAGE } from 'types/actions/Common.action';
import AppPopover from 'components/atoms/AppPopover';

import styles from './style.module.scss';

import 'ant-design-pro/dist/ant-design-pro.css';
type PropsTypes = {
  card: any;
  permission: Array<string>;
  handleAction?: (key: string, record: any, lanesInfo?: any) => void;
  handleUpdateStickyTask?: (card: any) => void;
};

const BoardCard = (props: PropsTypes) => {
  const dispatch = useDispatch();
  const { card, permission, handleAction, handleUpdateStickyTask } = props;
  const assignees = card?.assignees || [];
  const startDate = card?.startDate;
  const endDate = card?.endDate;
  const priority = card?.priority;
  const loading = card?.loading;
  const specialStaffInCharges: Array<any> = card?.specialStaffInCharges ?? [];
  const content = (
    <div style={{ display: 'flex' }}>
      <Menu className="popover-menu">
        {permission?.includes(TaskPermission.VIEW_DETAIL) && (
          <Menu.Item
            key={TaskAction.VIEW_DETAIL}
            onClick={(e) => {
              e.domEvent.stopPropagation();
              const record = {
                code: card?.code,
              };
              handleAction(TaskAction.VIEW_DETAIL, record);
            }}
          >
            <AppControlAction variant="view" />
            <IntlMessages id="common.viewDetail" />
          </Menu.Item>
        )}
        {permission?.includes(TaskPermission.EDIT) && (
          <Menu.Item
            key={TaskAction.EDIT}
            onClick={(e) => {
              e.domEvent.stopPropagation();
              const record = {
                code: card?.code,
              };
              handleAction(TaskAction.EDIT, record);
            }}
          >
            <AppControlAction variant="edit" />
            <IntlMessages id="common.edit" />
          </Menu.Item>
        )}
        {permission?.includes(TaskPermission.ATTACH_ASSIGNEES) &&
          !(
            !permission.includes(TaskPermission.UPDATE_SPECIAL_EMPLOYEE) &&
            specialStaffInCharges?.length > 0
          ) && (
            <Menu.Item
              key={TaskAction.ASSIGN}
              onClick={(e) => {
                e.domEvent.stopPropagation();
                const record = {
                  code: card?.code,
                  project: card?.project,
                  assignees: card?.assignees,
                };
                handleAction(TaskAction.ASSIGN, record);
              }}
            >
              <AppControlAction variant="assign" />
              <IntlMessages id="common.assignPersonToBeAction" />
            </Menu.Item>
          )}
        {permission?.includes(TaskPermission.ADD) && (
          <Menu.Item
            key={TaskAction.ADD_SUBTASKS}
            onClick={(e) => {
              e.domEvent.stopPropagation();
              const record = null;
              const project =
                card?.project?.code && card?.project?.name
                  ? {
                      value: card?.project?.code,
                      label: card?.project?.name,
                    }
                  : null;
              const parentTask = {
                value: card?.code,
                label: card?.name,
              };
              const lanesInfo = {
                project: project,
                workflowStatusValue: card?.workflowStatus?.code,
                parentTask: parentTask,
                isAddSubTask: true,
              };
              handleAction(TaskAction.ADD_SUBTASKS, record, lanesInfo);
            }}
          >
            <AppControlAction variant="add" />
            <IntlMessages id="common.addSubTasks" />
          </Menu.Item>
        )}
        {permission?.includes(TaskPermission.DELETE) && (
          <Menu.Item
            key={TaskAction.DELETE}
            onClick={(e) => {
              e.domEvent.stopPropagation();
              const recode = {
                code: card?.code,
                name: card?.name,
              };
              handleAction(TaskAction.DELETE, recode);
            }}
          >
            <AppControlAction variant="delete" />
            <IntlMessages id="common.delete" />
          </Menu.Item>
        )}
      </Menu>
    </div>
  );
  return (
    <Card
      bordered={false}
      style={{ width: '284px', cursor: 'pointer' }}
      className={clsx({
        [styles.board_card]: true,
        [styles.isExpired]: card?.isExpired,
      })}
      onDoubleClick={(e) => {
        if (permission.includes(TaskPermission.VIEW_DETAIL)) {
          const record = {
            code: card?.code,
          };
          handleAction(TaskAction.VIEW_DETAIL, record);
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
      {loading ? (
        <Row gutter={[0, 10]}>
          <Col xs={24}>
            <Skeleton paragraph={{ rows: 2 }} active />
          </Col>
        </Row>
      ) : (
        <Row gutter={[0, 12]}>
          <Col xs={24}>
            <Row wrap={false} gutter={[4, 4]} align={'middle'}>
              <Col flex={'auto'}>
                <AppText
                  className={'sm_title'}
                  title={`${card?.code}: ${card?.name}`}
                >
                  <label style={{ color: '#5E6368', marginRight: '4px' }}>
                    {card?.code}
                  </label>
                  <strong>{card?.name}</strong>
                </AppText>
              </Col>
              <Col flex={'24px'} className={styles.action}>
                <AppPopover
                  zIndex={10}
                  content={content}
                  placement="rightBottom"
                >
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="20"
                    height="20"
                    viewBox="0 0 20 20"
                    fill="none"
                  >
                    <path
                      d="M11.25 15.4163C11.25 16.1067 10.6904 16.6663 10 16.6663C9.30964 16.6663 8.75 16.1067 8.75 15.4163C8.75 14.726 9.30964 14.1663 10 14.1663C10.6904 14.1663 11.25 14.726 11.25 15.4163Z"
                      fill="#121111"
                    />
                    <path
                      d="M11.25 9.99967C11.25 10.69 10.6904 11.2497 10 11.2497C9.30964 11.2497 8.75 10.69 8.75 9.99967C8.75 9.30932 9.30964 8.74967 10 8.74967C10.6904 8.74967 11.25 9.30932 11.25 9.99967Z"
                      fill="#121111"
                    />
                    <path
                      d="M11.25 4.58301C11.25 5.27336 10.6904 5.83301 10 5.83301C9.30964 5.83301 8.75 5.27336 8.75 4.58301C8.75 3.89265 9.30964 3.33301 10 3.33301C10.6904 3.33301 11.25 3.89265 11.25 4.58301Z"
                      fill="#121111"
                    />
                  </svg>
                  {/* <AiOutlineEllipsis
                    onClick={(e) => e.stopPropagation()}
                    style={{ cursor: 'pointer', fontSize: '22px' }}
                  /> */}
                </AppPopover>
              </Col>
              <Col
                flex={'24px'}
                style={{ cursor: 'pointer' }}
                onClick={(e) => {
                  e.stopPropagation();
                  handleUpdateStickyTask(card);
                }}
                className={card?.isSticky ? styles.isSticky : styles.action}
              >
                {card?.isSticky ? (
                  <Image src={PinActive} width={24} height={24} alt="" />
                ) : (
                  <Image src={Pin} width={24} height={24} alt="" />
                )}
              </Col>
            </Row>
          </Col>
          {(startDate || endDate) && (
            <Col xs={24}>
              <AppText>
                {startDate && endDate
                  ? getRangeTimeString(startDate, endDate)
                  : startDate
                    ? getStartTimeString(startDate)
                    : getEndTimeString(endDate)}
              </AppText>
            </Col>
          )}

          {(assignees?.length > 0 || priority?.name || card?.progress > 0) && (
            <Col xs={24}>
              <Row
                justify={'space-between'}
                gutter={[8, 8]}
                align={'middle'}
                style={{ minHeight: '28px' }}
              >
                {assignees?.length > 0 && (
                  <Col>
                    <AvatarGroupDisplay items={assignees} maxCount={3} />
                  </Col>
                )}
                <Col>
                  <Row gutter={[8, 0]} align={'middle'}>
                    {card?.progress > 0 && (
                      <Col>
                        <AppText>{`${card?.progress}%`}</AppText>
                      </Col>
                    )}

                    {priority?.name && (
                      <Col>
                        <AppTag
                          title={priority?.name}
                          color={`${priority?.color ?? '000'}`}
                        />
                      </Col>
                    )}
                  </Row>
                </Col>
              </Row>
            </Col>
          )}
        </Row>
      )}
    </Card>
  );
};

export default memo(BoardCard);

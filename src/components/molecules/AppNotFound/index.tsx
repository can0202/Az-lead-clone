import { Col, Image, Row } from 'antd';
import React from 'react';
import { useIntl } from 'react-intl';

import imgEmpty from 'assets/image/Layer_1.png';
import imgNotFound from 'assets/image/NotFoundResult.png';
import AppText from 'components/atoms/AppText';

import styles from './style.module.scss';

export enum NotFoundType {
  CUSTOMER_LOG = 'customer_log',
  CUSTOMER = 'customer',
  TASK = 'task',
  MERGE = 'merge',
  EMPLOYEE = 'employee',
  ADD_EMPLOYEE = 'add_employee',
  WARE_HOUSE = 'warehouse',
  PROJECT = 'project',
  ROLES = 'roles',
  DEPARTMENT = 'department',
  PICK_LIST = 'pick_list',
  PROPERTY = 'property',
  INVENTORY = 'inventory',
  SALES_PROGRAMS = 'sales_programs',
  TRANSACTION = 'transaction',
  ENTERPRISE_INVITE = 'enterprise_invite',
  ENTERPRISE_MEMBER = 'enterprise_member',
  FORM = 'form',
  CART = 'cart',
  JOB_TYPE = 'job_type',
  TAGS = 'tags',
  WORK_FLOW = 'work_flow',
}

export const NotFoundMessages = {
  default: {
    title: 'common.emptyData',
    description: 'common.emptyDataDescription',
  },
  customer: {
    title: 'common.emptyCustomer',
    description: 'common.emptyCustomerDescription',
  },
  customer_log: {
    title: 'common.emptyCustomerLog',
    description: 'common.emptyCustomerLogDescription',
  },
  task: {
    title: 'common.emptyTask',
    description: 'common.emptyTaskDescription',
  },
  employee: {
    title: 'common.emptyEmployee',
    description: 'common.emptyEmployeeDescription',
  },
  merge: {
    title: 'common.emptyData',
    description: 'common.emptyMergeDescription',
  },
  add_employee: {
    title: 'common.noSearchPhoneHint',
    description: 'common.checkKeyword',
  },
  warehouse: {
    title: 'common.emptyWarehouse',
    description: 'common.emptyWarehouseDescription',
  },
  project: {
    title: 'common.emptyProject',
    description: 'common.emptyProjectDescription',
  },
  roles: {
    title: 'common.emptyRole',
    description: 'common.emptyRoleDescription',
  },
  department: {
    title: 'common.emptyDepartment',
    description: 'common.emptyDepartmentDescription',
  },
  pick_list: {
    title: 'common.emptyPickList',
    description: 'common.emptyPickListDescription',
  },
  property: {
    title: 'common.emptyProperty',
    description: 'common.emptyPropertyDescription',
  },
  inventory: {
    title: 'common.emptyInventory',
    description: 'common.emptyInventoryDescription',
  },
  sales_programs: {
    title: 'common.emptySaleProgram',
    description: 'common.emptySaleProgramDescription',
  },
  transaction: {
    title: 'common.emptyTransaction',
    description: 'common.emptyTransactionDescription',
  },
  enterprise_invite: {
    title: 'common.emptyInvite',
    description: 'common.emptyInviteDescription',
  },
  enterprise_member: {
    title: 'common.emptyEnterpriseMember',
    description: 'common.emptyEnterpriseMemberDescription',
  },
  form: {
    title: 'common.emptyForm',
    description: 'common.emptyFormDescription',
  },
  cart: {
    title: 'common.emptyCart',
    description: 'common.emptyCartDescription',
  },
  job_type: {
    title: 'common.emptyJobType',
    description: 'common.emptyJobTypeDescription',
  },
  tags: {
    title: 'common.emptyTags',
    description: 'common.emptyTagsDescription',
  },
  work_flow: {
    title: 'common.emptyWorkflow',
    description: 'common.emptyWorkflowDescription',
  },
};

const getMessageId = (type?: NotFoundType) => {
  return NotFoundMessages[type] || NotFoundMessages['default'];
};

type AppNotFoundProp = {
  searchWithDefaultValues?: boolean;
  hide?: boolean;
};

const AppNotFound = (props: AppNotFoundProp) => {
  const { searchWithDefaultValues = true, hide = false } = props;
  const { messages } = useIntl();
  return (
    <div
      className={styles.app_not_found}
      style={{ display: hide ? 'none' : 'flex' }}
    >
      <Row gutter={[16, 8]} justify={'center'} align={'middle'}>
        <Col xs={24}>
          <Image
            width={120}
            height={100}
            preview={false}
            src={searchWithDefaultValues ? imgEmpty.src : imgNotFound.src}
            alt={''}
          />
        </Col>
        <Col xs={24}>
          <AppText style={{ fontWeight: 500, fontSize: 16, color: '#111418' }}>
            {searchWithDefaultValues
              ? (messages['common.emptyData'] as string)
              : (messages['common.noResult'] as string)}
          </AppText>
        </Col>
      </Row>
    </div>
  );
};

export default AppNotFound;

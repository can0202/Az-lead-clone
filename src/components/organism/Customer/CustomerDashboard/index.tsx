import { Menu } from 'antd';
import { useIntl } from 'react-intl';
import { useDispatch } from 'react-redux';
import { useState } from 'react';
import { FormInstance } from 'antd/lib';

import {
  onAddCustomerEmployeeInCharge,
  onAddMultipleTags,
  onDownloadCustomers,
} from 'redux/actions/Customer';
import AppControlAction from 'components/atoms/AppControlAction';
import IntlMessages from '@crema/utility/IntlMessages';
import { CustomerPermission } from 'shared/constants/AppPermission';
import AppPopover from 'components/atoms/AppPopover';
import { CustomerAction } from 'shared/constants/AppVariables';
import { AppModalProps } from 'components/molecules/AppModalV3';

import ImportCustomer from '../ImportCustomer';
import AssignStaffInCharge from '../AssignEmployee';
import AssignTags from '../AssignTags';
import MergeCustomer from '../MergeCustomer';
import styles from './style.module.scss';
import { getCurrentTime } from '../../../../helpers/DateHelper';
type CustomerDashboardProps = {
  isDashboard: boolean;
  form: FormInstance;
  permission: Array<string>;
  selectedRowKeys: Array<any>;
  actionDisabled: boolean;
  handleChangeModalProps: (data: AppModalProps) => void;
  handleChangeSearchParams: (values: any) => void;
  searchParams: any;
};
const CustomerDashboard = (props: CustomerDashboardProps) => {
  const dispatch = useDispatch();
  const {
    isDashboard,
    form,
    permission,
    selectedRowKeys,
    actionDisabled,
    handleChangeModalProps,
    handleChangeSearchParams,
    searchParams,
  } = props;
  const { messages } = useIntl();
  const [mergeCustomerOpen, setMergeCustomerOpen] = useState(false);
  const [importCustomerOpen, setImportCustomerOpen] = useState(false);
  const handleAction = async (key: any, record: any) => {
    switch (key) {
      case CustomerAction.ATTACH_STAFF: {
        handleChangeModalProps({
          title: messages['common.assignStaffToBeInCharge'] as string,
          children: (
            <AssignStaffInCharge
              form={form}
              handleChangeModalProps={handleChangeModalProps}
            />
          ),
          okText: messages['common.agree'] as string,
          onOk: async () => {
            const { employees } = form.getFieldsValue();
            const payload = {
              customers: selectedRowKeys?.map((key) => {
                return {
                  code: key,
                };
              }),
              employee: employees,
            };
            handleChangeModalProps({
              confirmLoading: true,
              disabled: true,
            });
            const res: any = await dispatch(
              onAddCustomerEmployeeInCharge(payload),
            );
            if (res) {
              form.resetFields();
              handleChangeSearchParams({ page: 1 });
            }
            handleChangeModalProps({
              confirmLoading: false,
              disabled: true,
              open: res ? false : true,
            });
          },
          cancelText: messages['common.cancel'] as string,
          width: 480,
        });
        handleChangeModalProps({
          open: true,
        });
        break;
      }
      case CustomerAction.IMPORT: {
        setImportCustomerOpen(true);
        break;
      }
      case CustomerAction.ATTACH_TAGS: {
        handleChangeModalProps({
          title: messages['common.assignTags'] as string,
          children: (
            <AssignTags
              form={form}
              handleChangeModalProps={handleChangeModalProps}
            />
          ),
          okText: messages['common.agree'] as string,
          onOk: async () => {
            const { tags } = form.getFieldsValue();
            const payload = {
              customers: selectedRowKeys.map((key) => {
                return {
                  code: key,
                };
              }),
              tags: tags || [],
            };
            handleChangeModalProps({
              confirmLoading: false,
              disabled: true,
            });
            const res: any = await dispatch(onAddMultipleTags(payload));

            if (res) {
              form.resetFields();
              handleChangeSearchParams({ page: 1 });
            }
            handleChangeModalProps({
              confirmLoading: false,
              disabled: false,
              open: res ? false : true,
            });
          },
          cancelText: messages['common.cancel'] as string,
        });
        handleChangeModalProps({
          open: true,
        });
        break;
      }
      case CustomerAction.MERGE: {
        setMergeCustomerOpen(true);
        break;
      }

      case CustomerAction.DOWLOAD_CUSTOMER_LIST: {
        const now = new Date().toISOString().slice(0, 10);
        const res = await onDownloadCustomers(searchParams);
        if (res) {
          const url = window.URL.createObjectURL(new Blob([res.data]));
          const link = document.createElement('a');
          link.href = url;
          const date = getCurrentTime();
          link.setAttribute('download', `Danh sách khách hàng_${date}.xlsx`);
          document.body.appendChild(link);
          link.click();
        }
        break;
      }
      default:
        break;
    }
  };
  const content = (
    <div style={{ display: 'flex' }}>
      <Menu
        className="popover-menu"
        onClick={(e) => {
          e.domEvent.stopPropagation();
          const record = '';
          handleAction(e.key, record);
        }}
      >
        {permission?.includes(CustomerPermission.ATTACH_STAFF) &&
          !isDashboard && (
            <Menu.Item
              key={CustomerAction.ATTACH_STAFF}
              disabled={actionDisabled}
            >
              <AppControlAction variant="assigner" />
              <IntlMessages id="common.assignStaffToBeInCharge" />
            </Menu.Item>
          )}
        {permission?.includes(CustomerPermission.IMPORT) && (
          <Menu.Item key={CustomerAction.IMPORT}>
            <AppControlAction variant="upload" />
            <IntlMessages id="common.importCustomer" />
          </Menu.Item>
        )}
        {permission?.includes(CustomerPermission.EXPORT) && (
          <Menu.Item key={CustomerAction.DOWLOAD_CUSTOMER_LIST}>
            <AppControlAction variant="download" />
            <IntlMessages id="common.downloadCustomerList" />
          </Menu.Item>
        )}
        {/* {permission?.includes(CustomerPermission.MERGE) && (
          <Menu.Item key={CustomerAction.MERGE}>
            <AppControlAction variant='merge' />
            <IntlMessages id='common.mergeData' />
          </Menu.Item>
        )} */}
        {permission?.includes(CustomerPermission.ATTACH_TAGS) &&
          !isDashboard && (
            <Menu.Item
              key={CustomerAction.ATTACH_TAGS}
              disabled={actionDisabled}
            >
              <AppControlAction variant="tags" />
              <IntlMessages id="common.assignTags" />
            </Menu.Item>
          )}
      </Menu>
    </div>
  );
  return (
    <>
      <MergeCustomer
        isOpen={mergeCustomerOpen}
        setIsOpen={setMergeCustomerOpen}
        handleChangeSearchParams={handleChangeSearchParams}
      />
      <ImportCustomer
        isOpen={importCustomerOpen}
        setIsOpen={setImportCustomerOpen}
        handleChangeSearchParams={handleChangeSearchParams}
      />
      <AppPopover
        content={content}
        placement="bottom"
        className={styles.dashboard_icon}
      >
        <svg
          xmlns="http://www.w3.org/2000/svg"
          width="16"
          height="16"
          viewBox="0 0 16 16"
          fill="none"
        >
          <path
            d="M3.33333 13.8333C3.33333 14.4777 2.811 15 2.16667 15C1.52233 15 1 14.4777 1 13.8333C1 13.189 1.52233 12.6667 2.16667 12.6667C2.811 12.6667 3.33333 13.189 3.33333 13.8333ZM3.33333 8C3.33333 8.64433 2.811 9.16667 2.16667 9.16667C1.52233 9.16667 1 8.64433 1 8C1 7.35567 1.52233 6.83333 2.16667 6.83333C2.811 6.83333 3.33333 7.35567 3.33333 8ZM3.33333 2.16667C3.33333 2.811 2.811 3.33333 2.16667 3.33333C1.52233 3.33333 1 2.811 1 2.16667C1 1.52233 1.52233 1 2.16667 1C2.811 1 3.33333 1.52233 3.33333 2.16667ZM9.16667 13.8333C9.16667 14.4777 8.64433 15 8 15C7.35567 15 6.83333 14.4777 6.83333 13.8333C6.83333 13.189 7.35567 12.6667 8 12.6667C8.64433 12.6667 9.16667 13.189 9.16667 13.8333ZM9.16667 8C9.16667 8.64433 8.64433 9.16667 8 9.16667C7.35567 9.16667 6.83333 8.64433 6.83333 8C6.83333 7.35567 7.35567 6.83333 8 6.83333C8.64433 6.83333 9.16667 7.35567 9.16667 8ZM9.16667 2.16667C9.16667 2.811 8.64433 3.33333 8 3.33333C7.35567 3.33333 6.83333 2.811 6.83333 2.16667C6.83333 1.52233 7.35567 1 8 1C8.64433 1 9.16667 1.52233 9.16667 2.16667ZM15 13.8333C15 14.4777 14.4777 15 13.8333 15C13.189 15 12.6667 14.4777 12.6667 13.8333C12.6667 13.189 13.189 12.6667 13.8333 12.6667C14.4777 12.6667 15 13.189 15 13.8333ZM15 8C15 8.64433 14.4777 9.16667 13.8333 9.16667C13.189 9.16667 12.6667 8.64433 12.6667 8C12.6667 7.35567 13.189 6.83333 13.8333 6.83333C14.4777 6.83333 15 7.35567 15 8ZM15 2.16667C15 2.811 14.4777 3.33333 13.8333 3.33333C13.189 3.33333 12.6667 2.811 12.6667 2.16667C12.6667 1.52233 13.189 1 13.8333 1C14.4777 1 15 1.52233 15 2.16667Z"
            fill="#FCFCFC"
            stroke="#FCFCFC"
          />
        </svg>
        Tính năng
        <svg
          xmlns="http://www.w3.org/2000/svg"
          width="14"
          height="14"
          viewBox="0 0 14 14"
          fill="none"
        >
          <path
            fill-rule="evenodd"
            clip-rule="evenodd"
            d="M2.58434 4.96529C2.74158 4.78183 3.01778 4.76059 3.20123 4.91783L6.99985 8.17379L10.7985 4.91783C10.9819 4.76059 11.2581 4.78183 11.4154 4.96529C11.5726 5.14874 11.5514 5.42494 11.3679 5.58218L7.28457 9.08218C7.12073 9.22262 6.87896 9.22262 6.71512 9.08218L2.63179 5.58218C2.44834 5.42494 2.42709 5.14874 2.58434 4.96529Z"
            fill="#FCFCFC"
          />
        </svg>
      </AppPopover>
    </>
  );
};

export default CustomerDashboard;

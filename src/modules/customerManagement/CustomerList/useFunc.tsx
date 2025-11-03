import { AppState } from '@auth0/auth0-react';
import { Col, Form, Menu, Row, Tooltip, message } from 'antd';
import { useCallback, useEffect, useState } from 'react';
import { AiOutlineEllipsis } from 'react-icons/ai';
import { useIntl } from 'react-intl';
import { useDispatch, useSelector } from 'react-redux';
import Image from 'next/image';

import { CustomerPermission } from 'shared/constants/AppPermission';
import { CheckEqualObjectArr } from 'utils/ArrayHelper';
import ObjectHelper from 'utils/ObjectHelper';
import { loadState, saveState } from 'utils/LocalStore';
import {
  ActionType,
  CustomerAction,
  DraftStrings,
} from 'shared/constants/AppVariables';
import { pageSize } from 'shared/constants/AppConst';
import {
  onAddCustomerEmployeeInCharge,
  onAddMultipleTags,
  onCheckCustomerAccess,
  onDeleteCustomer,
  onDownloadCustomers,
  onGetCustomerList,
  onUpdateCustomerStatus,
  onUpdateStickyCustomer,
} from 'redux/actions/Customer';
import { ChooseInventoryType } from 'components/organism/SalesProgram/ChooseInventoryModal';
import UpdateCustomerStatus from 'components/organism/Customer/UpdateCustomerStatus';
import AssignTags from 'components/organism/Customer/AssignTags';
import AssignStaffInCharge from 'components/organism/Customer/AssignEmployee';
import AppControlAction from 'components/atoms/AppControlAction';
import IntlMessages from '@crema/utility/IntlMessages';
import Pin from 'assets/task/pin.svg';
import PinActive from 'assets/task/pin-active-pro.svg';
import { SHOW_MESSAGE } from 'types/actions/Common.action';
import AppPopover from 'components/atoms/AppPopover';
import { AppModalProps } from 'components/molecules/AppModalV3';
import AppText from 'components/atoms/AppText';
import { addLeadingZeros } from 'utils/FormUtils';

import { getOptionsMetadata, renderColFromMetadata } from './CustomerRender';
import { ConfigDisplayType, VIEW_MODE } from './types';

export const showMessage = (type, content) => {
  message.open({
    type,
    content,
  });
};
const useCustomerList = (permission: Array<string>) => {
  const featureArr: Array<string> = [
    CustomerPermission?.VIEW_DETAIL,
    CustomerPermission?.EDIT,
    CustomerPermission?.ATTACH_STAFF,
    CustomerPermission?.DELETE,
    CustomerPermission?.ADD_INVENTORY_INTERESTED,
    CustomerPermission?.UPDATE_STATUS,
    CustomerPermission?.ATTACH_TAGS,
  ];
  const showAction = permission?.some((i) => featureArr.includes(i));
  const dispatch = useDispatch();
  const { categories } = useSelector<AppState, AppState['category']>(
    ({ category }) => category,
  );
  const { identifyEmployee, currentUser } = useSelector<
    AppState,
    AppState['auth']
  >(({ auth }) => auth);
  const { messages } = useIntl();
  const [form] = Form.useForm();
  const [total, setTotal] = useState(0);
  const [current, setCurrent] = useState(1);
  const [searchWithDefaultValues, setSearchWithDefaultValues] = useState(true);
  const [selectedRowKeys, setSelectedRowKeys] = useState<Array<any>>([]);
  const [isDashboard, setIsDashboard] = useState(false);

  const [loading, setLoading] = useState(false);
  const [isRefresh, setIsRefresh] = useState(false);
  const initSearchParams = {
    page: 1,
    pageSize: pageSize.DEFAULT,
    searchText: '',
    customerGroup: [],
    customerSource: [],
    createdBy: [],
    staffInCharges: [],
    fromBirthDayTime: null,
    dateOfBirthTime: null,
    province: null,
    district: null,
    wards: null,
    status: [],
    tags: [],
    stickies: [],
    isSearchForMe: true,
    sortType: categories?.filterSortCustomerTypeShopCat[0].code,
  };
  const [searchParams, setSearchParams] = useState(initSearchParams);

  const [chooseInventoryInfo, setChooseInventoryInfo] = useState<{
    type: ChooseInventoryType | undefined;
    action: () => void;
    record: any;
  }>({
    type: undefined,
    action: () => {},
    record: null,
  });
  const [chooseInventoryOpen, setChooseInventoryOpen] = useState(false);

  const [actionDisabled, setActionDisabled] = useState(true);
  // App Modal
  const [modalProps, setModalProps] = useState<AppModalProps>({
    onCancel: () => {
      handleChangeModalProps({ open: false });
    },
    onClosable: () => {
      handleChangeModalProps({ open: false });
    },
  });

  const [configDisplay, setConfigDisplay] = useState<ConfigDisplayType>({
    formCode: '',
    metadata: [],
  });

  // PickList Modal
  const [info, setInfo] = useState<{
    type: ActionType | undefined;
    action: () => void;
    record: any;
  }>({
    type: undefined,
    action: () => {},
    record: null,
  });
  const [customerModalOpen, setCustomerModalOpen] = useState(false);

  // StickyPin Component
  const StickyPin = ({ isSticky, onClick }) => {
    const pinSrc = isSticky ? PinActive : Pin;
    return (
      <Image
        src={pinSrc}
        alt=""
        style={{ cursor: 'pointer' }}
        onClick={(e) => {
          e.stopPropagation();
          onClick(e);
        }}
        onDoubleClick={(e) => e.stopPropagation()}
      />
    );
  };

  // Optimized columns
  const defaultLeftColumns = [
    {
      title: 'STT',
      dataIndex: 'index',
      key: 'index',
      align: 'center',
      width: 60,
      fixed: 'left',
    },
    {
      title: <IntlMessages id="common.code" />,
      width: 110,
      dataIndex: 'code',
      key: 'code',
      fixed: 'left',
      isSystem: true,
      render: (_: any, record: any) => {
        const isSticky = record?.isSticky || false;
        const code = record?.code || 'N/A';

        return (
          <Row align="middle" gutter={[0, 0]} wrap={false}>
            <Col style={{ cursor: 'pointer' }} flex="28px">
              <StickyPin
                isSticky={isSticky}
                onClick={() => handleUpdateStickyTask(record)}
              />
            </Col>
            <Col flex="auto">
              {code.length > 10 ? (
                <Tooltip title={code}>
                  <AppText ellipsis>{code}</AppText>
                </Tooltip>
              ) : (
                <AppText>{code}</AppText>
              )}
            </Col>
          </Row>
        );
      },
    },
    {
      title: <IntlMessages id="common.fullName" />,
      width: 200,
      dataIndex: 'name',
      key: 'name',
      ellipsis: {
        showTitle: false,
      },
      fixed: 'left',
      isSystem: true,
      render: (_: any, record: any) => {
        const name = record?.name || 'N/A';

        return (
          <Tooltip title={name.length > 20 ? name : undefined}>
            <div style={{ width: 'fit-content' }}>
              <div className="ellipsis-text">{name || 'N/A'}</div>
            </div>
          </Tooltip>
        );
      },
    },
  ];

  const [allColumns, setAllColumns] = useState<Array<any>>([]);
  const [customerColumns, setCustomerColumns] =
    useState<Array<any>>(defaultLeftColumns);
  const [currentSelectedRows, setCurrentSelectedRows] = useState<Array<any>>(
    [],
  );
  const [formCode, setFormCode] = useState('');
  const [metadata, setMetadata] = useState<Array<any>>([]);
  const [dataSource, setDataSource] = useState<Array<any>>([]);
  const [customerDataSource, setCustomerDataSource] = useState<
    Array<any> | undefined
  >(undefined);

  // Utility function to create menu items
  const createMenuItem = (action, icon, label, isEnabled, handleClick) => (
    <Menu.Item key={action} disabled={!isEnabled} onClick={handleClick}>
      <AppControlAction variant={icon} />
      <IntlMessages id={label} />
    </Menu.Item>
  );

  // Optimized column definition
  const defaultRightColumns = [
    {
      title: 'Thao tác',
      key: 'action',
      width: 80,
      fixed: 'right',
      align: 'center',
      render: (_: any, record: any) => {
        const permissions = permission ?? [];
        const actionsEnable = record?.actionsEnable ?? [];
        const specialStaffInCharges = record?.specialStaffInCharges || [];

        if (actionsEnable.length === 0 && permissions.length === 0)
          return <> </>;

        const menuActions = [
          {
            action: CustomerAction.VIEW_DETAIL,
            icon: 'view',
            label: 'common.viewDetail',
            isEnabled:
              permissions.includes(CustomerPermission.VIEW_DETAIL) &&
              actionsEnable.includes(CustomerAction.VIEW_DETAIL),
          },
          {
            action: CustomerAction.EDIT,
            icon: 'edit',
            label: 'common.edit',
            isEnabled:
              permissions.includes(CustomerPermission.EDIT) &&
              actionsEnable.includes(CustomerAction.EDIT),
          },
          {
            action: CustomerAction.ATTACH_STAFF,
            icon: 'assigner',
            label: 'common.assignStaffToBeInCharge',
            isEnabled:
              permissions.includes(CustomerPermission.ATTACH_STAFF) &&
              !(
                !permissions.includes(
                  CustomerPermission.UPDATE_SPECIAL_EMPLOYEE,
                ) && specialStaffInCharges.length > 0
              ) &&
              actionsEnable.includes(CustomerAction.ATTACH_STAFF),
          },
          {
            action: CustomerAction.DELETE,
            icon: 'delete',
            label: 'common.deleteCustomer',
            isEnabled:
              permissions.includes(CustomerPermission.DELETE) &&
              actionsEnable.includes(CustomerAction.DELETE),
          },
          {
            action: CustomerAction.ADD_INVENTORY_INTERESTED,
            icon: 'add',
            label: 'common.addInventoryInterested',
            isEnabled:
              permissions.includes(
                CustomerPermission.ADD_INVENTORY_INTERESTED,
              ) &&
              actionsEnable.includes(CustomerAction.ADD_INVENTORY_INTERESTED),
          },
          {
            action: CustomerAction.UPDATE_STATUS,
            icon: 'refresh',
            label: 'common.updateStatus',
            isEnabled:
              permissions.includes(CustomerPermission.UPDATE_STATUS) &&
              actionsEnable.includes(CustomerAction.UPDATE_STATUS),
          },
          {
            action: CustomerAction.ATTACH_TAGS,
            icon: 'tags',
            label: 'common.assignTags',
            isEnabled:
              permissions.includes(CustomerPermission.ATTACH_TAGS) &&
              actionsEnable.includes(CustomerAction.ATTACH_TAGS),
          },
        ];

        const menuItems = menuActions
          .filter(({ isEnabled }) => isEnabled)
          .map(({ action, icon, label, isEnabled }) =>
            createMenuItem(action, icon, label, isEnabled, (e) => {
              e.domEvent.stopPropagation();
              handleAction(action, record);
            }),
          );

        const content = <Menu className="popover-menu">{menuItems}</Menu>;

        return (
          showAction && (
            <AppPopover content={content} placement="bottom">
              <AiOutlineEllipsis
                onClick={(e) => e.stopPropagation()}
                style={{ cursor: 'pointer', fontSize: '22px' }}
              />
            </AppPopover>
          )
        );
      },
    },
  ];

  const handleSetCutomersColumns = useCallback(
    (options: Array<any>) => {
      let customersColumns: Array<any> = [...defaultLeftColumns];
      options
        ?.filter((item: any) => item.isSortable)
        ?.map((item: any, index: number) => {
          const col = renderColFromMetadata(item);
          customersColumns.push(col);
        });
      customersColumns = [...customersColumns, ...defaultRightColumns];
      setCustomerColumns(customersColumns);
    },
    [searchParams],
  );

  const handleSetAllColumns = useCallback(() => {
    let allColumns: Array<any> = [...defaultLeftColumns];
    metadata
      ?.filter((item: any) => item.isSortable)
      ?.map((item: any, index: number) => {
        const col = renderColFromMetadata(item);
        allColumns.push(col);
      });
    allColumns = [...allColumns, ...defaultRightColumns];
    setAllColumns(allColumns);
  }, [searchParams, metadata]);

  const handleChangeModalProps = useCallback((info: AppModalProps) => {
    setModalProps((pre) => {
      return {
        ...pre,
        ...info,
      };
    });
  }, []);

  const handleAction = useCallback(
    async (key: any, record: any) => {
      switch (key) {
        case CustomerAction.VIEW_DETAIL: {
          /* Tạm đóng kiểm tra access trước khi hiển thị để tránh chậm */

          // const req = {
          //   shopId: currentUser?.currentLoginShop?.id,
          //   code: record.code,
          // };
          // const res: any = await dispatch(onCheckCustomerAccess(req));
          // if (res?.code == '200') {
          //   handleOpenCustomerModal(ActionType.VIEW, record);
          //   setCustomerModalOpen(true);
          // } else {
          //   const messages = res?.message;
          //   message.error(messages);
          // }

          // View detail customer
          handleOpenCustomerModal(ActionType.VIEW, record);
          setCustomerModalOpen(true);
          break;
        }
        case CustomerAction.EDIT: {
          // Edit customer
          const req = {
            shopId: currentUser?.currentLoginShop?.id,
            code: record.code,
          };
          const res: any = await dispatch(onCheckCustomerAccess(req));
          if (res?.code == '200') {
            handleOpenCustomerModal(ActionType.EDIT, record);
            setCustomerModalOpen(true);
          } else {
            const messages = res?.message;
            message.error(messages);
          }
          break;
        }
        case CustomerAction.ATTACH_STAFF: {
          // Assign Staff In Charge
          const staffInCharges: Array<any> = record?.staffInChargesValues || [];
          handleChangeModalProps({
            title: messages['common.assignStaffToBeInCharge'] as string,
            children: (
              <AssignStaffInCharge
                form={form}
                staffInCharges={staffInCharges}
                handleChangeModalProps={handleChangeModalProps}
              />
            ),
            okText: messages['common.agree'] as string,
            onOk: async () => {
              handleChangeModalProps({
                confirmLoading: true,
              });
              const code = record?.code;
              const customers = [
                {
                  code: code,
                },
              ];
              const { employees } = form.getFieldsValue();
              const payload = {
                customers: customers,
                employee: employees,
              };
              const res: any = await dispatch(
                onAddCustomerEmployeeInCharge(payload),
              );
              if (res) {
                form.resetFields();
                // Cập nhật lại theo bug ngày 6/12/2024: reload lại ở trang hiện tại
                handleChangeSearchParams({ ...searchParams });
              }
              handleChangeModalProps({
                confirmLoading: false,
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
        case CustomerAction.UPDATE_STATUS: {
          // Assign Staff In Charge
          handleChangeModalProps({
            title: messages['common.notifications'] as string,
            children: (
              <UpdateCustomerStatus
                form={form}
                record={record}
                handleChangeModalProps={handleChangeModalProps}
              />
            ),
            okText: messages['common.agree'] as string,
            onOk: async () => {
              handleChangeModalProps({
                confirmLoading: true,
              });
              const code = record?.code;
              const { status } = form.getFieldsValue();
              const payload = {
                code: code,
                status: status,
              };
              const res: any = await dispatch(onUpdateCustomerStatus(payload));
              handleChangeModalProps({
                open: res ? false : true,
                confirmLoading: false,
              });
              if (res) {
                form.resetFields();
                // Cập nhật lại theo bug ngày 6/12/2024: reload lại ở trang hiện tại
                handleChangeSearchParams({ ...searchParams });
              }
            },
            cancelText: messages['common.cancel'] as string,
            width: 480,
            disabled: true,
          });
          handleChangeModalProps({
            open: true,
          });
          break;
        }
        case CustomerAction.DELETE: {
          // Delete customer
          handleChangeModalProps({
            title: messages['common.submit'] as string,
            children: (
              <span>
                {'Bạn có chắc chắn muốn xóa khách hàng '}
                <strong>{`${record?.code} - ${record?.name}`}</strong>
                {' không?'}
              </span>
            ),
            okText: messages['common.agree'] as string,
            onOk: async () => {
              handleChangeModalProps({
                confirmLoading: true,
              });
              await dispatch(onDeleteCustomer(record.code));
              // Cập nhật lại theo bug ngày 27/9: reload lại ở trang hiện tại
              handleChangeSearchParams({ ...searchParams });
              handleChangeModalProps({
                confirmLoading: false,
                open: false,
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
        case CustomerAction.ADD_INVENTORY_INTERESTED: {
          // Add inventory interest
          const info = {
            type: ChooseInventoryType.ADD_INVETORY_INTEREST,
            action: () => {
              form.resetFields();
              // Cập nhật lại theo bug ngày 6/12/2024: reload lại ở trang hiện tại
              handleChangeSearchParams({ ...searchParams });
            },
            record: record,
          };
          setChooseInventoryInfo(info);
          setChooseInventoryOpen(true);
          break;
        }
        case CustomerAction.ATTACH_TAGS: {
          const currentTags: Array<any> = record?.tagsValues ?? [];
          handleChangeModalProps({
            title: messages['common.assignTags'] as string,
            children: (
              <AssignTags
                form={form}
                currentTags={currentTags}
                handleChangeModalProps={handleChangeModalProps}
              />
            ),
            okText: messages['common.agree'] as string,
            onOk: async () => {
              const customers = [
                {
                  code: record?.code,
                },
              ];
              const { tags } = form.getFieldsValue();
              const payload = {
                customers,
                tags: tags || [],
              };
              handleChangeModalProps({
                confirmLoading: true,
              });
              const res: any = await dispatch(onAddMultipleTags(payload));
              if (res) {
                form.resetFields();
                // Cập nhật lại theo bug ngày 6/12/2024: reload lại ở trang hiện tại
                handleChangeSearchParams({ ...searchParams });
              }
              handleChangeModalProps({
                confirmLoading: false,
                open: res ? false : true,
              });
            },
            disabled: false,
            cancelText: messages['common.cancel'] as string,
          });
          handleChangeModalProps({
            open: true,
          });
          break;
        }
        case CustomerAction.DOWNLOAD_INFO: {
          const code = record.code;
          const searchParams = {
            searchText: code,
          };
          const now = new Date().toISOString().slice(0, 10);
          const res = await onDownloadCustomers(searchParams);

          if (res) {
            const url = window.URL.createObjectURL(new Blob([res.data]));
            const link = document.createElement('a');
            link.href = url;
            link.setAttribute('download', `Biểu mẫu khách hàng - ${now}.xlsx`);
            document.body.appendChild(link);
            link.click();
          }
          break;
        }
        default:
          break;
      }
    },
    [searchParams],
  );

  const handleOpenCustomerModal = useCallback(
    (type: ActionType, record: any) => {
      const info = {
        draftString: DraftStrings.customer,
        type: type,
        action: () => {
          handleChangeSearchParams({ ...searchParams });
        },
        record: record,
      };
      setInfo(info);
      setCustomerModalOpen(true);
    },
    [searchParams],
  );

  const handleUpdateStickyTask = async (record: any) => {
    const isSticky = record?.isSticky;
    const reqParams = {
      code: record.code,
      isSticky: !isSticky,
    };
    const res: any = await dispatch(onUpdateStickyCustomer(reqParams));
    if (res) {
      handleChangeSearchParams({ ...searchParams });
    }
  };

  const handleRenderColumns = useCallback(
    (metadata: Array<any>, formCode: string) => {
      if (!identifyEmployee || !formCode) return;
      setMetadata(metadata);
      setFormCode(formCode);
      const metaOptions: Array<any> = getOptionsMetadata(metadata) || [];
      let configOptions: any = loadState('configOptions') ?? {};
      let currIdentify: any = configOptions[identifyEmployee] ?? {};
      const currMeta = currIdentify[formCode]?.meta ?? [];
      const isValid: boolean = CheckEqualObjectArr(metaOptions, currMeta);
      const currOptions: Array<any> = currIdentify[formCode]?.options ?? [];
      const currDataSource: Array<any> =
        currIdentify[formCode]?.dataSource || [];
      const options =
        currOptions?.length && isValid ? currOptions : metaOptions;

      const dataSource =
        currDataSource?.length && isValid ? currDataSource : metaOptions;
      currIdentify = {
        ...currIdentify,
        [formCode]: {
          options: options,
          dataSource: dataSource,
          meta: isValid ? currMeta : metaOptions,
        },
      };
      configOptions = {
        ...configOptions,
        [identifyEmployee]: currIdentify,
      };
      setDataSource(dataSource);
      setCurrentSelectedRows(options);
      handleSetCutomersColumns(options);
      saveState('configOptions', configOptions);
    },
    [searchParams, identifyEmployee],
  );

  const handleChangeSearchParams = useCallback(
    (params: any) => {
      const newSearchParams = {
        ...searchParams,
        ...params,
      };
      const searchWithDefaultValues = ObjectHelper.isEmpty(newSearchParams, [
        'page',
        'pageSize',
        'isSearchForMe',
        'sortType',
      ]);
      setSearchWithDefaultValues(searchWithDefaultValues);
      setSearchParams((pre) => ({ ...pre, ...newSearchParams }));
    },
    [searchParams],
  );

  useEffect(() => {
    const fetchCustomerLists = async () => {
      if (isDashboard) return; // Không search nếu đang ở mode kanban
      setLoading(true);
      const newSearchParams = {
        ...searchParams,
        pageSize: pageSize.DEFAULT,
      };
      const res: any = await dispatch(onGetCustomerList(newSearchParams));
      const customerDataSource: Array<any> = [];
      const elements = res?.elements ?? [];
      const current = res?.currentPage ?? 1;
      elements?.forEach((item: any, index: number) => {
        const page = (current - 1) * pageSize.DEFAULT + index + 1;
        const customerDetailMap = item?.customerDetailMap || [];
        const tags: Array<any> = item?.tags || [];
        customerDataSource.push({
          ...item,
          index: addLeadingZeros(
            page,
            page.toString().length + (1 - page.toString().length),
          ),
          key: item?.code ? item?.code : index,
          id: item?.code,
          customerType: item?.customerType?.name,
          customerGroup: item?.customerGroup?.name,
          customerSource: item?.customerSource?.name,
          createdBy: item?.createdBy?.name,
          tagsValues: tags,
          statusValues: item?.status,
          staffInChargesValues: item?.staffInCharges,
          specialStaffInChargesExtra: item?.specialStaffInChargesExtra,
          ...customerDetailMap,
        });
      });
      setCustomerDataSource(customerDataSource);

      const metadata: Array<any> = res?.metadata || [];
      const formCode = res?.formCode || '';
      handleRenderColumns(metadata, formCode);

      setConfigDisplay({
        formCode: res?.formCode ?? '',
        metadata: res?.metadata || [],
      });
      setCurrent(res?.currentPage ?? 1);
      setTotal(res?.total ?? 0);
      setLoading(false);
    };
    fetchCustomerLists();
  }, [searchParams, isRefresh]);

  useEffect(() => {
    if (formCode) handleSetAllColumns();
  }, [formCode]);

  const handleSelectChange = (selectedRowKeys: any, selectedRows: any) => {
    setSelectedRowKeys(selectedRowKeys);
    setActionDisabled(selectedRowKeys.length < 1);
  };

  const handleChangeViewMode = useCallback(
    (target: VIEW_MODE) => {
      switch (target) {
        case VIEW_MODE.KANBAN:
          if (isDashboard) {
            showMessage('success', 'Bạn đang xem dưới dạng kanban!');
            return;
          }
          setSelectedRowKeys([]);
          setActionDisabled(true);
          setIsDashboard(true);
          break;

        case VIEW_MODE.LIST:
          if (!isDashboard) {
            showMessage('success', 'Bạn đang xem dạng bảng!');
            return;
          }
          setIsDashboard(false);
          handleChangeSearchParams({ page: 1 });
          break;
        default:
          break;
      }
    },
    [isDashboard, setIsDashboard, handleChangeSearchParams],
  );

  const handleDoubleClickRow = (record: any) => {
    const actionsEnable = record?.actionsEnable || [];
    if (
      permission.includes(CustomerPermission?.VIEW_DETAIL) &&
      actionsEnable.includes(CustomerAction.VIEW_DETAIL)
    ) {
      handleAction(CustomerAction.VIEW_DETAIL, record);
    } else {
      const toastProps = {
        type: 'error',
        message: 'Thông báo',
        description: 'Bạn không có quyền xem nội dung này.',
      };
      dispatch({ type: SHOW_MESSAGE, payload: toastProps });
    }
  };

  return {
    configDisplay,
    form,
    searchWithDefaultValues,
    loading,
    total,
    dataSource,
    setDataSource,
    current,
    setCurrent,
    customerModalOpen,
    setCustomerModalOpen,
    info,
    handleOpenCustomerModal,
    handleChangeSearchParams,

    modalProps,
    actionDisabled,
    handleSelectChange,
    selectedRowKeys,

    chooseInventoryInfo,
    chooseInventoryOpen,
    setChooseInventoryOpen,
    handleChangeModalProps,

    setIsRefresh,
    searchParams,

    isDashboard,
    handleChangeViewMode,

    allColumns,
    customerDataSource,
    customerColumns,
    setCustomerColumns,
    currentSelectedRows,
    setCurrentSelectedRows,
    defaultRightColumns,
    handleDoubleClickRow,
  };
};

export default useCustomerList;

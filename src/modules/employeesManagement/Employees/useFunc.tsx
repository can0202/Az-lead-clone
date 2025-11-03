import { Form, Menu, message, Tooltip } from 'antd';
import { useCallback, useEffect, useState } from 'react';
import { AiOutlineEllipsis } from 'react-icons/ai';
import { useIntl } from 'react-intl';
import { useDispatch, useSelector } from 'react-redux';
import { AppState } from '@auth0/auth0-react';

import IntlMessages from '@crema/utility/IntlMessages';
import AppControlAction from 'components/atoms/AppControlAction';
import AppParagraph from 'components/atoms/AppPharagraph';
import AppPopover from 'components/atoms/AppPopover';
import AppTag from 'components/atoms/AppTag';
import AppText from 'components/atoms/AppText';
import AppTitleLable from 'components/atoms/AppTitleLable';
import { AppModalProps } from 'components/molecules/AppModalV3';
import EmployeeAdd from 'components/organism/Employee/EmployeeAdd';
import EmployeeViewDetail from 'components/organism/Employee/EmployeeViewDetail';
import {
  onApproveEmployeesVerification,
  onCancelInvitationEmployee,
  onGetEmployees,
  onInviteUser,
} from 'redux/actions/Employees';
import { pageSize } from 'shared/constants/AppConst';
import { APP_MESSAGE } from 'shared/constants/AppMessage';
import {
  EmployeesPermission,
  IEmployeesPermission,
} from 'shared/constants/AppPermission';
import { ActionType } from 'shared/constants/AppVariables';
import { addLeadingZeros } from 'utils/FormUtils';
import ObjectHelper from 'utils/ObjectHelper';
import EmployeeApproval from 'components/organism/Employee/EmployeeApproval';
import { EmployeeApprovalType } from 'types/models/Employee';
import EmployeeRejectModal from 'components/organism/Employee/EmployeeRejectModal';
import { EmployeeActions, IEmployeeActions } from 'shared/constants/AppActions';

const useEmployees = () => {
  const { menuPermissions } = useSelector<AppState, AppState['auth']>(
    ({ auth }) => auth,
  );
  const permission: IEmployeesPermission = menuPermissions?.['employees'];
  const [form] = Form.useForm();
  const { messages } = useIntl();
  const dispatch = useDispatch();
  const [total, setTotal] = useState(0);
  const [current, setCurrent] = useState(1);
  const [dataSource, setDataSource] = useState<Array<any> | undefined>(
    undefined,
  );
  const [isSearchAll, setIsSearchAll] = useState(true);
  const [editEmployeeModalOpen, setEditEmployeeModalOpen] = useState(false);
  const [updateStatusModalOpen, setUpdateStatusModalOpen] = useState(false);

  const [modalProps, setModalProps] = useState<AppModalProps>({});
  const [secondModalProps, setSecondModalProps] = useState<AppModalProps>({});

  // PickList Modal
  const [info, setInfo] = useState<{
    type: string;
    action: () => void;
    record: any;
  }>({
    type: '',
    action: () => {},
    record: null,
  });

  const initialColumns = [
    {
      title: 'STT',
      dataIndex: 'index',
      width: 50,
      align: 'center',
      fixed: 'left',
    },
    {
      index: 'code',
      title: messages['common.code'],
      width: 60,
      dataIndex: 'code',
      fixed: 'left',
      render: (_: any, record: any) => {
        return (
          <Tooltip title={record?.code}>
            <AppText ellipsis>{record?.code}</AppText>
          </Tooltip>
        );
      },
    },
    {
      index: '2',
      title: messages['common.fullName'],
      width: 120,
      dataIndex: 'name',
      ellipsis: {
        showTitle: false,
      },
      fixed: 'left',
      render: (_: any, record: any) => {
        return (
          <Tooltip title={record?.name}>
            <AppText ellipsis>{record?.name || '-'}</AppText>
          </Tooltip>
        );
      },
    },
    {
      title: messages['common.username'],
      width: 120,
      dataIndex: 'username',
      ellipsis: {
        showTitle: false,
      },
      fixed: 'left',
      render: (_: any, record: any) => {
        return (
          <Tooltip title={record?.userName}>
            <AppText ellipsis>{record?.userName || '-'}</AppText>
          </Tooltip>
        );
      },
    },
    {
      index: '3',
      title: messages['common.phone'],
      width: 120,
      dataIndex: 'phone',
      ellipsis: {
        showTitle: false,
      },
      render: (_: any, record: any) => {
        return (
          <Tooltip title={record?.phone}>
            <AppText ellipsis>{record?.phone || '-'}</AppText>
          </Tooltip>
        );
      },
    },
    {
      title: messages['common.email'],
      width: 120,
      dataIndex: 'email',
      ellipsis: {
        showTitle: false,
      },
      render: (_: any, record: any) => {
        return (
          <Tooltip title={record?.email}>
            <AppText ellipsis>{record?.email || '-'}</AppText>
          </Tooltip>
        );
      },
    },
    {
      index: '4',
      title: messages['common.department'],
      dataIndex: 'department',
      width: 160,
      ellipsis: {
        showTitle: false,
      },
      render: (_: any, record: any) => {
        const department: Array<any> = record?.workSpaces ?? [];
        const departmentText = department
          .map((item: any) => item?.department?.name)
          .join(', ');
        return (
          <Tooltip title={departmentText}>
            <AppText ellipsis>{departmentText}</AppText>
          </Tooltip>
        );
      },
    },
    {
      index: '5',
      title: messages['common.laborContractShort'],
      dataIndex: 'labourContract',
      width: 120,
      ellipsis: {
        showTitle: false,
      },
      render: (_: any, record: any) => {
        return (
          <Tooltip title={record?.labourContract?.name}>
            <AppText ellipsis>{record?.labourContract?.name || '-'}</AppText>
          </Tooltip>
        );
      },
    },
    {
      index: '6',
      title: messages['common.position'],
      dataIndex: 'position',
      width: 160,
      ellipsis: {
        showTitle: false,
      },
      render: (_: any, record: any) => {
        const position: Array<any> = record?.workSpaces ?? [];
        const positionText = position
          ?.map((item: any) => item?.position?.name)
          .join(', ');
        return (
          <Tooltip title={positionText}>
            <AppText ellipsis>{positionText || '-'}</AppText>
          </Tooltip>
        );
      },
    },
    {
      index: 'status',
      title: messages['common.status'],
      dataIndex: 'status',
      width: 120,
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
      width: 100,
      align: 'center',
      fixed: 'right',
      render: (_: any, record: any) => {
        const actionsEnable: Array<IEmployeeActions> =
          record?.actionsEnable ?? [];
        const content = (
          <div style={{ display: 'flex' }}>
            <Menu
              className="popover-menu"
              onClick={(e: any) => {
                e.domEvent.stopPropagation();
                handleAction(e.key, record);
              }}
              onDoubleClick={(e) => e.stopPropagation()}
            >
              {permission?.includes(EmployeesPermission.VIEW_DETAIL) && (
                <Menu.Item
                  key={EmployeeActions.VIEW_DETAIL}
                  disabled={
                    !actionsEnable?.includes(EmployeeActions.VIEW_DETAIL)
                  }
                >
                  <AppControlAction variant="view" />
                  <IntlMessages id="common.viewDetail" />
                </Menu.Item>
              )}
              {permission?.includes(EmployeesPermission.EDIT) && (
                <Menu.Item
                  key={EmployeeActions.EDIT}
                  disabled={!actionsEnable?.includes(EmployeeActions.EDIT)}
                >
                  <AppControlAction variant="edit" />
                  <IntlMessages id="common.edit" />
                </Menu.Item>
              )}
              {permission?.includes(EmployeesPermission.CANCEL_INVTATION) && (
                <Menu.Item
                  key={EmployeeActions.CANCEL_INVITATION}
                  disabled={
                    !actionsEnable?.includes(EmployeeActions.CANCEL_INVITATION)
                  }
                >
                  <AppControlAction variant="cancelInvite" />
                  <IntlMessages id="common.cancelInvite" />
                </Menu.Item>
              )}

              {permission?.includes(EmployeesPermission.UPDATE_STATUS) && (
                <Menu.Item
                  key={EmployeeActions.UPDATE_STATUS}
                  disabled={
                    record?.isOwnerShop ||
                    !actionsEnable?.includes(EmployeeActions.UPDATE_STATUS)
                  }
                >
                  <AppControlAction variant="refresh" />
                  <IntlMessages id="common.updateStatus" />
                </Menu.Item>
              )}
              {permission?.includes(EmployeesPermission.KYC_VERIFY) && (
                <Menu.Item
                  key={EmployeeActions.APPROVAL_EMPLOYEE}
                  disabled={
                    !actionsEnable.includes(EmployeeActions.KYC_VERIFICATION)
                  }
                >
                  <AppControlAction variant="approval-account" />
                  <IntlMessages id="common.approvalAccount" />
                </Menu.Item>
              )}
            </Menu>
          </div>
        );
        return (
          <AppPopover content={content} placement="bottom">
            <AiOutlineEllipsis
              onClick={(e) => e.stopPropagation()}
              style={{ cursor: 'pointer', fontSize: '22px' }}
            />
          </AppPopover>
        );
      },
    },
  ];
  const [columns, setColumns] = useState<Array<any>>(initialColumns);

  const [loading, setLoading] = useState(false);
  const [searchParams, setSearchParams] = useState({
    page: 1,
    pageSize: pageSize.DEFAULT,
    searchText: '',
    status: [],
    departments: [],
    positions: [],
    leftDepartment: ['2'],
  });

  useEffect(() => {
    const fetchEmployees = async () => {
      setLoading(true);
      const isSearchAll = ObjectHelper.isEmpty(searchParams, [
        'page',
        'pageSize',
      ]);
      setIsSearchAll(isSearchAll);
      const res: any = await dispatch(onGetEmployees(searchParams));
      const dateSource: Array<any> = [];
      const elements = res?.elements ?? [];
      const current = res?.currentPage ?? 1;
      elements.forEach((item: any, index: number) => {
        const page = (current - 1) * pageSize.DEFAULT + index + 1;
        dateSource.push({
          ...item,
          index: addLeadingZeros(
            page,
            page.toString().length + (1 - page.toString().length),
          ),
          key: item?.code ? item?.code : index,
        });
      });
      setDataSource(dateSource);
      setCurrent(res?.currentPage ?? 1);
      setTotal(res?.total ?? 0);
      setColumns(initialColumns);
      setLoading(false);
    };
    fetchEmployees();
  }, [searchParams]);

  const handleAction = async (key: IEmployeeActions, record: any) => {
    switch (key) {
      case EmployeeActions.VIEW_DETAIL: {
        // View detail
        if (permission?.includes(EmployeesPermission.VIEW_DETAIL)) {
          setModalProps({
            open: true,
            title: (
              <AppTitleLable
                title={'common.employeeInfor'}
                recordTitle={record?.code}
              />
            ),
            children: <EmployeeViewDetail record={record} />,
            okText: messages['common.close'] as string,
            onOk: async () => {
              handleChangeModalProps({
                open: false,
              });
            },
            onClosable: () => {
              handleChangeModalProps({
                open: false,
              });
            },
            width: 1200,
            styles: {
              body: {
                height: 'calc(100vh - 235px)',
                overflow: 'hidden',
                padding: '16px 8px 16px 16px',
              },
            },
            disabled: false,
          });
        } else {
          message.error(APP_MESSAGE.NO_ACCESS);
        }
        break;
      }
      case EmployeeActions.EDIT: {
        // Edit Employee
        const info = {
          type: ActionType.EDIT,
          action: () => {
            handleChangeSearchParams({
              ...searchParams,
            });
          },
          record: record,
        };
        setInfo(info);
        setEditEmployeeModalOpen(true);
        break;
      }
      case EmployeeActions.UPDATE_STATUS: {
        // Update status
        const info = {
          type: EmployeeActions.UPDATE_STATUS,
          action: () => {
            handleChangeSearchParams({
              ...searchParams,
            });
          },
          record: record,
        };
        setInfo(info);
        setUpdateStatusModalOpen(true);
        break;
      }
      case EmployeeActions.CANCEL_INVITATION: {
        setModalProps({
          open: true,
          title: <AppTitleLable title={'common.submit'} />,
          children: (
            <AppParagraph>
              Bạn có chắc chắn muốn hủy lời mời tham gia workspace không?
            </AppParagraph>
          ),
          okText: messages['common.submit'] as string,
          cancelText: messages['common.cancel'] as string,
          onOk: async () => {
            handleChangeModalProps({
              confirmLoading: true,
            });
            const code = record?.code;
            await dispatch(onCancelInvitationEmployee(code));
            handleChangeSearchParams({
              page: 1,
            });
            handleChangeModalProps({
              confirmLoading: true,
              open: false,
            });
          },
          onCancel: () => {
            handleChangeModalProps({
              open: false,
            });
          },
          onClosable: () => {
            handleChangeModalProps({
              open: false,
            });
          },
          width: 480,
          disabled: false,
        });
        break;
      }
      case EmployeeActions.APPROVAL_EMPLOYEE: {
        setModalProps({
          open: true,
          title: (
            <AppTitleLable
              title={'common.registerInfo'}
              recordTitle={record?.code}
            />
          ),
          children: <EmployeeApproval record={record} />,
          okText: messages['common.approve'] as string,
          cancelText: messages['common.reject'] as string,

          onOk: async () => {
            setSecondModalProps({
              open: true,
              title: messages['common.submit'] as string,
              children: (
                <span>
                  Bạn có chắc chắn muốn duyệt đăng ký của
                  <strong>{` ${record?.name} - ${record?.email} `}</strong>
                  không?
                </span>
              ),
              okText: messages['common.agree'] as string,
              cancelText: messages['common.cancel'] as string,
              onOk: async () => {
                setSecondModalProps((pre) => ({
                  ...pre,
                  confirmLoading: true,
                }));
                const params = {
                  code: record?.code,
                  status: EmployeeApprovalType.ACCEPT,
                };
                await dispatch(onApproveEmployeesVerification(params));
                setSecondModalProps((pre) => ({
                  ...pre,
                  confirmLoading: false,
                  open: false,
                }));
                setModalProps((pre) => ({
                  ...pre,
                  open: false,
                }));
                handleChangeSearchParams({
                  page: 1,
                });
              },
              onCancel: () => {
                setSecondModalProps((pre) => ({
                  ...pre,
                  open: false,
                }));
              },
              onClosable: () => {
                setSecondModalProps((pre) => ({
                  ...pre,
                  open: false,
                }));
              },
              width: 480,
              disabled: false,
            });
          },
          onCancel: () => {
            setSecondModalProps({
              open: true,
              title: messages['common.submit'] as string,
              children: (
                <EmployeeRejectModal
                  form={form}
                  record={record}
                  handleChangeSecondModalProps={handleChangeSecondModalProps}
                />
              ),
              okText: messages['common.agree'] as string,
              cancelText: messages['common.cancel'] as string,
              onOk: async () => {
                setSecondModalProps((pre) => ({
                  ...pre,
                  confirmLoading: true,
                }));
                const data = form.getFieldsValue();
                const reason = data?.reason;
                const params = {
                  code: record?.code,
                  status: EmployeeApprovalType.REJECT,
                  reason,
                };
                await dispatch(onApproveEmployeesVerification(params));
                setSecondModalProps((pre) => ({
                  ...pre,
                  confirmLoading: false,
                  open: false,
                }));
                form.resetFields();
                setModalProps((pre) => ({
                  ...pre,
                  open: false,
                }));
                handleChangeSearchParams({
                  page: 1,
                });
              },
              onCancel: () => {
                form.resetFields();
                setSecondModalProps((pre) => ({
                  ...pre,
                  open: false,
                }));
              },
              onClosable: () => {
                form.resetFields();
                setSecondModalProps((pre) => ({
                  ...pre,
                  open: false,
                }));
              },
              width: 480,
              disabled: true,
            });
          },
          onClosable: () => {
            handleChangeModalProps({
              open: false,
            });
          },
          styles: {
            body: { height: 'calc(100vh - 406px)' },
          },
          width: 720,
          disabled: false,
        });
        break;
      }
      default:
        break;
    }
  };

  const handleChangeSearchParams = (params: any) => {
    setSearchParams({
      ...searchParams,
      ...params,
    });
  };
  const handleAddEmployee = () => {
    setModalProps({
      open: true,
      title: messages['common.addEmployee'] as string,
      children: (
        <EmployeeAdd
          form={form}
          handleChangeModalProps={handleChangeModalProps}
        />
      ),
      okText: messages['common.add'] as string,
      cancelText: messages['common.cancel'] as string,
      onOk: async () => {
        handleChangeModalProps({
          confirmLoading: true,
        });
        const formData = form.getFieldsValue();
        const { authUserId, positionCode } = formData;
        const res: any = await dispatch(onInviteUser(authUserId, positionCode));
        handleChangeModalProps({
          open: res ? false : true,
          confirmLoading: false,
        });
        if (res) {
          form.resetFields();
          handleChangeSearchParams({
            ...searchParams,
            page: 1,
          });
        }
      },
      onCancel: () => {
        form.resetFields();
        handleChangeModalProps({
          open: false,
        });
      },
      onClosable: () => {
        form.resetFields();
        handleChangeModalProps({
          open: false,
        });
      },
      width: 480,
      styles: {
        body: {
          // height: 300,
          overflow: 'hidden',
        },
      },
      disabled: true,
    });
  };

  const handleChangeModalProps = useCallback((values: AppModalProps) => {
    setModalProps((pre) => ({ ...pre, ...values }));
  }, []);

  const handleChangeSecondModalProps = useCallback((values: AppModalProps) => {
    setSecondModalProps((prev: any) => ({ ...prev, ...values }));
  }, []);

  const handleDoubleClick = useCallback((record: any) => {
    handleAction(EmployeeActions.VIEW_DETAIL, record);
  }, []);

  return {
    permission,
    isSearchAll,
    loading,
    total,
    columns,
    dataSource,
    current,
    setCurrent,
    handleAddEmployee,
    handleChangeSearchParams,
    info,

    editEmployeeModalOpen,
    setEditEmployeeModalOpen,

    updateStatusModalOpen,
    setUpdateStatusModalOpen,

    modalProps,
    secondModalProps,
    handleDoubleClick,
  };
};

export default useEmployees;

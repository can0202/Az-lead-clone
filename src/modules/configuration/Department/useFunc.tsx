import { useEffect, useState } from 'react';
import { Menu, Tooltip } from 'antd';
import { AiOutlineEllipsis } from 'react-icons/ai';
import { useDispatch } from 'react-redux';
import { useIntl } from 'react-intl';

import { ActionType, DraftStrings } from 'shared/constants/AppVariables';
import { pageSize } from 'shared/constants/AppConst';
import { addLeadingZeros } from 'utils/FormUtils';
import IntlMessages from '@crema/utility/IntlMessages';
import AppControlAction from 'components/atoms/AppControlAction';
import {
  onDeleteDepartment,
  onGetDepartmentDetail,
  onGetDepartments,
} from 'redux/actions/Departments';
import ObjectHelper from 'utils/ObjectHelper';
import {
  DepartmentsPermission,
  EmployeesPermission,
  IEmployeesPermission,
} from 'shared/constants/AppPermission';
import { DepartmentsAction } from 'shared/constants/AppActions';
import AppPopover from 'components/atoms/AppPopover';
import AppText from 'components/atoms/AppText';
import AppTypo from 'components/atoms/AppTypo';
import { AppModalProps } from 'components/molecules/AppModalV3';

const featureArr: Array<string> = [
  DepartmentsPermission.VIEW_DETAIL,
  DepartmentsPermission.EDIT,
  DepartmentsPermission.DELETE,
];

const useFunc = (
  permission: Array<DepartmentsPermission>,
  employeesPermission: Array<IEmployeesPermission>,
) => {
  const { messages } = useIntl();
  const [dataSource, setDataSource] = useState<Array<any> | undefined>(
    undefined,
  );
  const [currentRecord, setCurrenRecord] = useState<any>(null);
  const [isRefreshChild, setIsRefreshChild] = useState(false);
  const [currentPage, setCurrentPage] = useState(1);
  const [total, setTotal] = useState(0);
  const [loading, setLoading] = useState(false);
  const [isRefresh, setIsRefresh] = useState(false);
  const [isSearchAll, setIsSearchAll] = useState(true);
  const [modalProps, setModalProps] = useState<AppModalProps>();
  const [searchParams, setSearchParams] = useState({
    page: currentPage,
    pageSize: pageSize.DEFAULT,
    searchText: '',
    departments: '',
  });

  const [modalInfomation, setModalInfomation] = useState<{
    draftString: string;
    type: string;
    action: () => void;
    record: any;
  }>({
    draftString: '',
    type: '',
    action: () => {},
    record: null,
  });
  // Department Modal
  const [isOpenDepartmentModal, setIsOpenDepartmentModal] = useState(false);
  const [addEmployeeOpen, setAddEmployeeOpen] = useState(false);

  const dispatch = useDispatch();
  const initialColumns = [
    {
      title: 'STT',
      dataIndex: 'index',
      align: 'center',
      width: 50,
    },
    {
      title: <IntlMessages id="common.code" />,
      width: 80,
      dataIndex: 'code',
      key: 'code',
      render: (_: any, record: any) => {
        return (
          <Tooltip title={record?.code}>
            <AppText ellipsis>{record?.code ?? '-'}</AppText>
          </Tooltip>
        );
      },
    },
    {
      title: <IntlMessages id="common.name" />,
      width: 200,
      dataIndex: 'name',
      key: '2',
      ellipsis: {
        showTitle: false,
      },
      render: (_: any, record: any) => {
        return (
          <Tooltip title={record?.name}>
            <AppText ellipsis>{record?.name ?? '-'}</AppText>
          </Tooltip>
        );
      },
    },
    {
      title: <IntlMessages id="common.description" />,
      dataIndex: 'description',
      key: '3',
      width: 200,
      ellipsis: {
        showTitle: false,
      },
      render: (_: any, record: any) => {
        return (
          <Tooltip title={record?.description}>
            <AppText ellipsis>{record?.description ?? '-'}</AppText>
          </Tooltip>
        );
      },
    },
    {
      title: <IntlMessages id="common.managementPerson" />,
      dataIndex: 'managementPersonnel',
      key: '4',
      width: 200,
      ellipsis: {
        showTitle: false,
      },
      render: (_: any, record: any) => {
        const { managerWorkSpace } = record;
        const title = managerWorkSpace?.employee?.name ?? '-';
        return (
          <Tooltip title={title}>
            <AppText ellipsis>{title}</AppText>
          </Tooltip>
        );
      },
    },
    {
      title: <IntlMessages id="common.numberOfPersonnel" />,
      dataIndex: 'numberOfPersonnel',
      key: '5',
      width: 200,
      ellipsis: {
        showTitle: false,
      },
      render: (_: any, record: any) => {
        return (
          <Tooltip title={`${record?.size ?? 0}`}>
            <AppText ellipsis>{`${record?.size ?? 0}`}</AppText>
          </Tooltip>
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
        const content = (
          <div style={{ display: 'flex' }}>
            <Menu
              className="popover-menu"
              onClick={(e) => {
                e.domEvent.stopPropagation();
                handleAction(e.key, record);
              }}
              onDoubleClick={(e) => e.stopPropagation()}
            >
              {permission?.includes(DepartmentsPermission.VIEW_DETAIL) && (
                <Menu.Item key={DepartmentsAction.VIEW_DETAIL}>
                  <AppControlAction variant="view" />
                  <IntlMessages id="common.viewDetail" />
                </Menu.Item>
              )}
              {permission?.includes(DepartmentsPermission.EDIT) && (
                <Menu.Item key={DepartmentsAction.EDIT}>
                  <AppControlAction variant="edit" />
                  <IntlMessages id="common.edit" />
                </Menu.Item>
              )}
              {permission?.includes(DepartmentsPermission.EDIT) && (
                <Menu.Item key={DepartmentsAction.ADD_EMPLOYEES}>
                  <AppControlAction variant="add" />
                  <IntlMessages id="common.addEmployee" />
                </Menu.Item>
              )}

              {permission?.includes(DepartmentsPermission.DELETE) && (
                <Menu.Item
                  key={DepartmentsAction.DELETE}
                  disabled={record.isSystem || record?.size > 0}
                >
                  <AppControlAction variant="delete" />
                  <IntlMessages id="common.delete" />
                </Menu.Item>
              )}
            </Menu>
          </div>
        );
        const showAction = permission?.some((i) => featureArr.includes(i));
        return (
          showAction && (
            <AppPopover content={content} placement="topLeft">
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
  const [columns, setColumns] = useState<any>(initialColumns);

  useEffect(() => {
    setLoading(true);
    const fetchDepartments = async () => {
      const isSearchAll = ObjectHelper.isEmpty(searchParams, [
        'page',
        'pageSize',
      ]);
      setIsSearchAll(isSearchAll);
      const res: any = await dispatch(onGetDepartments(searchParams));
      const elements = res?.elements ?? [];
      const dataSource: any = [];
      const current = res?.currentPage ?? 1;
      elements?.forEach((item: any, index: number) => {
        const page = (current - 1) * pageSize.DEFAULT + index + 1;
        dataSource.push({
          ...item,
          index: addLeadingZeros(
            page,
            page.toString().length + (1 - page.toString().length),
          ),
          key: item?.code ? item?.code : index,
        });
      });

      setColumns(initialColumns);
      setCurrentPage(res?.currentPage ?? 1);
      setDataSource(dataSource);
      setTotal(res?.total ?? 0);
      setLoading(false);
    };
    fetchDepartments();
  }, [searchParams, isRefresh]);

  const addDepartment = async () => {
    const info = {
      draftString: DraftStrings.department,
      type: ActionType.ADD,
      action: () => {
        setIsOpenDepartmentModal(false);
        setIsRefresh((pre) => !pre);
      },
      record: null,
    };
    setModalInfomation(info);
    setIsOpenDepartmentModal(true);
  };

  const handleAction = async (key: any, record: any) => {
    switch (key) {
      case DepartmentsAction.VIEW_DETAIL: {
        // View department detail
        const info = {
          draftString: DraftStrings.department,
          type: ActionType.VIEW,
          action: () => {
            setIsOpenDepartmentModal(false);
          },
          record: record,
        };
        setModalInfomation(info);
        setIsOpenDepartmentModal(true);
        break;
      }
      case DepartmentsAction.EDIT: {
        // Edit department
        const code = record?.code;
        const res: any = await dispatch(onGetDepartmentDetail(code));
        const info = {
          draftString: DraftStrings.department,
          type: ActionType.EDIT,
          action: () => {
            setIsOpenDepartmentModal(false);
            setIsRefresh((pre) => !pre);
            setIsRefreshChild((pre) => !pre);
          },
          record: res,
        };
        setModalInfomation(info);
        setIsOpenDepartmentModal(true);
        break;
      }
      case DepartmentsAction.DELETE: {
        setModalProps({
          open: true,
          title: 'Xác nhận',
          children: (
            <AppTypo variant="p-md-reg">
              {' '}
              Bạn có chắc chắn muốn xóa phòng ban{' '}
              <strong>{`${record?.code} - ${record?.name} `}</strong>
              không?
            </AppTypo>
          ),
          okText: messages['common.agree'] as string,
          cancelText: messages['common.cancel'] as string,
          onOk: async () => {
            setModalProps((pre) => ({ ...pre, confirmLoading: true }));
            const departmentCode = record?.code;
            await dispatch(onDeleteDepartment(departmentCode));
            setModalProps((pre) => ({
              ...pre,
              open: false,
              confirmLoading: false,
            }));
            setIsRefresh((pre) => !pre);
            setIsRefreshChild((pre) => !pre);
          },
          onCancel: () => {
            setModalProps((pre) => ({ ...pre, open: false }));
          },
          onClosable: () => {
            setModalProps((pre) => ({ ...pre, open: false }));
          },
          width: 480,
        });
        break;
      }
      case DepartmentsAction.ADD_EMPLOYEES: {
        // Add employee
        const info = {
          draftString: '',
          type: '',
          action: () => {
            setIsRefreshChild((pre) => !pre);
            handleChangeSearchParams({ ...searchParams });
            setIsOpenDepartmentModal(false);
          },
          record: record,
        };
        setModalInfomation(info);
        setAddEmployeeOpen(true);
        break;
      }
      default:
        break;
    }
  };

  const handleChangeSearchParams = async (values: any) => {
    setSearchParams({
      ...searchParams,
      ...values,
    });
  };

  const handleClickRow = (record: any) => {
    if (!employeesPermission?.includes(EmployeesPermission.ACCESS)) {
      // Nếu không có quyền xem nhân viên thì không được xem chi tiết phòng ban
      return;
    }
    setCurrenRecord(record);
  };

  return {
    isSearchAll,
    searchParams,
    total,
    columns,
    loading,

    dataSource,
    currentPage,
    setIsRefresh,
    setCurrentPage,
    currentRecord,
    isRefreshChild,
    setIsRefreshChild,

    addDepartment,
    modalProps,

    handleChangeSearchParams,

    modalInfomation,
    isOpenDepartmentModal,
    setIsOpenDepartmentModal,

    addEmployeeOpen,
    setAddEmployeeOpen,

    handleClickRow,
    handleAction,
  };
};

export default useFunc;

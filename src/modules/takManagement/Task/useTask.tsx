import { Col, Form, Menu, Row, Tooltip, message } from 'antd';
import React, { useCallback, useEffect, useState } from 'react';
import { AiOutlineEllipsis } from 'react-icons/ai';
import { useIntl } from 'react-intl';
import { useDispatch, useSelector } from 'react-redux';
import { FaCircle } from 'react-icons/fa';
import { AppState } from '@auth0/auth0-react';
import Image from 'next/image';

import IntlMessages from '@crema/utility/IntlMessages';
import AppControlAction from 'components/atoms/AppControlAction';
import AppProgressPercent from 'components/atoms/AppProgressPercent';
import AppTag from 'components/atoms/AppTag';
import AssignStaffInCharge from 'components/organism/Task/AssignEmployee';
import {
  onAssginEmployee,
  onDeleteTask,
  onGetTasks,
  onUpdateStickyTask,
} from 'redux/actions/Task';
import { pageSize } from 'shared/constants/AppConst';
import { ActionType, TaskAction } from 'shared/constants/AppVariables';
import { addLeadingZeros } from 'utils/FormUtils';
import ObjectHelper from 'utils/ObjectHelper';
import { TaskPermission } from 'shared/constants/AppPermission';
import AppTypo from 'components/atoms/AppTypo';
import AvatarGroupDisplay from 'components/molecules/AvatarGroupDisplay';
import Pin from 'assets/task/pin.svg';
import PinActive from 'assets/task/pin-active-pro.svg';
import { getDateTimeString } from 'utils/DateHelper';
import { SHOW_MESSAGE } from 'types/actions/Common.action';
import AppText from 'components/atoms/AppText';
import AppPopover from 'components/atoms/AppPopover';
import { AppModalProps } from 'components/molecules/AppModalV3';

import { TaskSearchParams, VIEW_MODE } from './types';

export const showMessage = (type, content) => {
  message.open({
    type,
    content,
  });
};

const useTask = (permission: Array<string>) => {
  const { categories } = useSelector<AppState, AppState['category']>(
    ({ category }) => category,
  );
  const { messages } = useIntl();
  const dispatch = useDispatch();
  // App Modal
  const [form] = Form.useForm();
  const [isOpenModal, setIsOpenModal] = useState(false);
  const [modalInfo, setModalInfo] = useState<AppModalProps>({
    title: '',
    children: '',
    okText: '',
    cancelText: '',
    onCancel: () => {},
    onOk: () => {},
    onClosable: () => {
      setIsOpenModal(false);
      form.resetFields();
    },
    disabled: true,
  });
  const [total, setTotal] = useState(0);
  const [current, setCurrent] = useState(1);
  const [dataSource, setDataSource] = useState<Array<any> | undefined>(
    undefined,
  );
  const [project, setProject] = useState<any>(null);
  const [projectCode, setProjectCode] = useState<string | null>(null);
  const [isDashboard, setIsDashboard] = useState(false);
  const [loading, setLoading] = useState(false);
  const [searchWithDefaultValues, setSearchWithDefaultValues] = useState(true);
  const taskDateFilterTypeShopCat: Array<any> =
    categories?.taskDateFilterTypeShopCat || [];
  const taskDateFilter = taskDateFilterTypeShopCat?.find(
    (item) => item?.metadata === 'mainOption',
  );
  const sortType = categories?.filterSortTaskTypeShopCat[0].code || '';
  const initSearchParams = {
    page: 1,
    pageSize: pageSize.DEFAULT,
    searchText: '',
    status: [],
    assignees: '',
    createdBy: '',
    priorities: '',
    jobTypes: '',
    fromDate: '',
    toDate: '',
    projectCode: '',
    taskDateFilter: taskDateFilter?.code,
    isSearchForMe: true,
    sortType: sortType,
    stickies: [],
  };
  const [searchParams, setSearchParams] =
    useState<TaskSearchParams>(initSearchParams);

  const initialColumns: any = [
    {
      title: 'STT',
      dataIndex: 'index',
      width: 54,
      align: 'center',
    },
    {
      index: 'code',
      title: <IntlMessages id="common.code" />,
      width: 110,
      dataIndex: 'code',
      render: (_: any, record: any) => {
        const isSticky = record?.isSticky;
        const handleClick = (e) => {
          e.stopPropagation();
          handleUpdateStickyTask(record);
        };
        const handleDoubleClick = (e) => {
          e.stopPropagation();
        };
        return (
          <Row align={'middle'} gutter={[0, 0]} wrap={false}>
            <Col style={{ cursor: 'pointer' }} flex={'28px'}>
              {isSticky ? (
                <Image
                  src={PinActive}
                  alt=""
                  style={{ cursor: 'pointer' }}
                  onClick={handleClick}
                  onDoubleClick={handleDoubleClick}
                />
              ) : (
                <Image
                  src={Pin}
                  alt=""
                  style={{ cursor: 'pointer' }}
                  onClick={handleClick}
                  onDoubleClick={handleDoubleClick}
                />
              )}
            </Col>
            <Col flex={'auto'}>
              <Tooltip title={record?.code}>
                <AppText ellipsis>{record?.code}</AppText>
              </Tooltip>
            </Col>
          </Row>
        );
      },
    },
    {
      index: 'name',
      title: <IntlMessages id="common.name" />,
      width: 400,
      dataIndex: 'name',
      render: (_: any, record: any) => {
        return (
          <Tooltip title={record?.name}>
            <AppText ellipsis>{record?.name ?? '-'}</AppText>
          </Tooltip>
        );
      },
    },
    {
      index: 'project',
      title: <IntlMessages id="common.project" />,
      width: 150,
      dataIndex: 'project',
      render: (_: any, record: any) => {
        return (
          <Tooltip title={record?.project?.name}>
            <AppText ellipsis>{record?.project?.name ?? '-'}</AppText>
          </Tooltip>
        );
      },
    },
    {
      title: <IntlMessages id="common.status" />,
      dataIndex: 'status',
      key: 'status',
      width: 150,
      render: (text, record) => {
        const workflowStatus = record?.workflowStatus;
        return (
          <>
            {workflowStatus?.name ? (
              <AppTag
                title={`${workflowStatus?.name ?? 'Trống'}`}
                color={`${workflowStatus?.color ?? '#000000'}`}
              />
            ) : (
              '-'
            )}
          </>
        );
      },
    },
    {
      title: <IntlMessages id="common.progress" />,
      dataIndex: 'progress',
      width: 100,
      render: (_: any, record: any) => {
        return (
          <Tooltip title={`${record?.progress ?? 0}%`}>
            <AppText>
              <AppProgressPercent percent={record?.progress ?? 0} />
            </AppText>
          </Tooltip>
        );
      },
    },
    {
      title: <IntlMessages id="common.assignees" />,
      dataIndex: 'assignees',
      width: 150,
      render: (_: any, record: any) => {
        const assignees: Array<any> = record?.assignees ?? [];
        return (
          <>
            {assignees.length > 0 ? (
              <AvatarGroupDisplay
                items={assignees}
                maxCount={3}
                justify="start"
              />
            ) : (
              '-'
            )}
          </>
        );
      },
    },
    {
      title: <IntlMessages id="common.priority" />,
      dataIndex: 'priority',
      width: 110,
      render: (_: any, record: any) => {
        return record?.priority ? (
          <AppTag
            // icon={<FaCircle />}
            title={`${record?.priority?.name}`}
            color={`${record?.priority?.color ?? '000000'}`}
          />
        ) : (
          '-'
        );
      },
    },
    {
      title: <IntlMessages id="common.startDate" />,
      dataIndex: 'startDate',
      key: 'startDate',
      width: 135,
      render: (_: any, record: any) => {
        return (
          <Tooltip title={record?.startDate ?? ''}>
            <AppText ellipsis>
              {record?.startDate ? getDateTimeString(record?.startDate) : '-'}
            </AppText>
          </Tooltip>
        );
      },
    },
    {
      title: <IntlMessages id="common.endDate" />,
      dataIndex: 'endDate',
      key: 'endDate',
      width: 135,
      render: (_: any, record: any) => {
        return (
          <Tooltip title={record?.endDate ?? ''}>
            <AppText ellipsis>
              {record?.endDate ? getDateTimeString(record?.endDate) : '-'}
            </AppText>
          </Tooltip>
        );
      },
    },

    {
      index: '11',
      title: <IntlMessages id="common.jobType" />,
      dataIndex: 'jobType',
      ellipsis: {
        showTitle: false,
      },
      width: 120,
      render: (_: any, record: any) => {
        return (
          <Tooltip title={record?.jobType?.name ?? ''}>
            <AppText ellipsis>{record?.jobType?.name ?? '-'}</AppText>
          </Tooltip>
        );
      },
    },
    {
      title: <IntlMessages id="common.createdDate" />,
      dataIndex: 'createdDate',
      key: 'createdDate',
      width: 150,
      render: (_: any, record: any) => {
        return (
          <Tooltip title={record?.createdDate ?? ''}>
            <AppText ellipsis>
              {record?.createdDate
                ? getDateTimeString(record?.createdDate)
                : '-'}
            </AppText>
          </Tooltip>
        );
      },
    },
    {
      title: 'Thao tác',
      key: 'action',
      fixed: 'right',
      width: 80,
      align: 'center',
      render: (_: any, record: any) => {
        const specialStaffInCharges: Array<any> =
          record?.specialStaffInCharges ?? [];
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
              {permission?.includes(TaskPermission.VIEW_DETAIL) && (
                <Menu.Item key={TaskAction.VIEW_DETAIL}>
                  <AppControlAction variant="view" />
                  <IntlMessages id="common.viewDetail" />
                </Menu.Item>
              )}
              {permission?.includes(TaskPermission.EDIT) && (
                <Menu.Item key={TaskAction.EDIT}>
                  <AppControlAction variant="edit" />
                  <IntlMessages id="common.edit" />
                </Menu.Item>
              )}
              {permission?.includes(TaskPermission.ATTACH_ASSIGNEES) &&
                !(
                  !permission.includes(
                    TaskPermission.UPDATE_SPECIAL_EMPLOYEE,
                  ) && specialStaffInCharges?.length > 0
                ) && (
                  <Menu.Item key={TaskAction.ASSIGN}>
                    <AppControlAction variant="assgin" />
                    <IntlMessages id="common.assignPersonToBeAction" />
                  </Menu.Item>
                )}
              {permission?.includes(TaskPermission.ADD) && (
                <Menu.Item key={TaskAction.ADD_SUBTASKS}>
                  <AppControlAction variant="add" />
                  <IntlMessages id="common.addSubTasks" />
                </Menu.Item>
              )}
              {permission?.includes(TaskPermission.DELETE) && (
                <Menu.Item key={TaskAction.DELETE}>
                  <AppControlAction variant="delete" />
                  <IntlMessages id="common.delete" />
                </Menu.Item>
              )}
            </Menu>
          </div>
        );
        return (
          <AppPopover zIndex={1} content={content} placement="bottom">
            <AiOutlineEllipsis
              onClick={(e) => e.stopPropagation()}
              style={{ cursor: 'pointer', fontSize: '22px' }}
            />
          </AppPopover>
        );
      },
    },
  ];

  const handleUpdateStickyTask = async (record: any) => {
    const isSticky = record?.isSticky;
    const reqParams = {
      code: record.code,
      isSticky: !isSticky,
    };
    const res: any = await dispatch(onUpdateStickyTask(reqParams));
    if (res) {
      handleChangeSearchParams({ ...searchParams });
    }
  };

  const [columns, setColumns] = useState<any>(initialColumns);

  useEffect(() => {
    const fetchTasks = async () => {
      if (isDashboard) return;
      setLoading(true);
      const searchWithDefaultValues = ObjectHelper.isEmpty(searchParams, [
        'page',
        'pageSize',
        'isSearchForMe',
        'sortType',
        'taskDateFilter',
      ]);
      setSearchWithDefaultValues(searchWithDefaultValues);
      const newSearchParams = {
        ...searchParams,
        pageSize: pageSize.DEFAULT,
        projectCode: project?.value,
      };
      const res: any = await dispatch(onGetTasks(newSearchParams));
      const dataSource: Array<any> = [];
      const elements = res?.elements ?? [];
      const current = res?.currentPage ?? 1;
      elements?.forEach((item: any, index: number) => {
        const page = (current - 1) * pageSize.DEFAULT + index + 1;
        dataSource?.push({
          ...item,
          index: addLeadingZeros(
            page,
            page.toString().length + (1 - page.toString().length),
          ),
          key: item?.code ? item?.code : index,
        });
      });
      setTotal(res?.total ?? 0);
      setDataSource(dataSource);
      setCurrent(current);
      const columnCustom = isDashboard
        ? initialColumns?.filter((column) => column.dataIndex !== 'project')
        : initialColumns;
      setColumns(columnCustom);
      setLoading(false);
    };
    fetchTasks();
  }, [searchParams]);

  const handleAction = async (key: any, record: any) => {
    switch (key) {
      case TaskAction.VIEW_DETAIL: {
        const info: any = {
          draftString: '',
          type: ActionType.VIEW,
          action: () => {
            setIsOpen(false);
            handleChangeSearchParams({ ...searchParams });
          },
          record: record,
        };
        setInfo(info);
        setIsOpen(true);
        break;
      }
      case TaskAction.EDIT: {
        const info: any = {
          draftString: '',
          type: ActionType.EDIT,
          action: () => {
            setIsOpen(false);
            handleChangeSearchParams({ ...searchParams });
          },
          record: record,
        };
        setInfo(info);
        setIsOpen(true);
        break;
      }
      case TaskAction.ADD_SUBTASKS: {
        // Add sub task
        const parentTask = {
          value: record?.code,
          label: record?.name,
        };
        const project =
          record?.project?.code && record?.project?.name
            ? {
                value: record?.project?.code,
                label: record?.project?.name,
              }
            : null;
        const info: any = {
          draftString: '',
          type: ActionType.ADD,
          action: () => {
            setIsOpen(false);
            handleChangeSearchParams({ ...searchParams });
          },
          record: null,
          lanesInfo: {
            project: project,
            workflowStatusValue: record?.workflowStatus?.code,
            parentTask: parentTask,
            isAddSubTask: true,
          },
        };
        setInfo(info);
        setIsOpen(true);
        break;
      }
      case TaskAction.ASSIGN: {
        // Assign person to be in charge
        const modalInfo: AppModalProps = {
          title: messages['common.assignPersonToBeAction'] as string,
          children: <AssignStaffInCharge form={form} record={record} />,
          okText: messages['common.agree'] as string,
          cancelText: messages['common.cancel'] as string,
          onCancel: () => {
            form.resetFields();
            setIsOpenModal(false);
          },
          onClosable: () => {
            form.resetFields();
            setIsOpenModal(false);
          },
          onOk: async () => {
            setModalInfo((pre: any) => ({ ...pre, confirmLoading: true }));
            const { employees } = form.getFieldsValue();
            const assignees = employees?.map((code: any) => {
              return {
                code: code,
              };
            });
            const reqParams = {
              code: record.code,
              assignees: assignees,
            };
            const res: any = await dispatch(onAssginEmployee(reqParams));
            if (res) {
              form.resetFields();
              setIsOpenModal(false);
              handleChangeSearchParams({ ...searchParams });
            }
            setModalInfo((pre: any) => ({ ...pre, confirmLoading: false }));
          },
        };
        setModalInfo(modalInfo);
        setIsOpenModal(true);
        break;
      }
      case TaskAction.DELETE: {
        // Delete task
        const modalInfo: AppModalProps = {
          title: 'Xác nhận',
          children: (
            <div>
              <AppTypo variant="p-md-reg">
                Bạn có chắc chắn muốn xóa công việc{' '}
                <strong>{`${record?.code} - ${record?.name} `}</strong>không?
              </AppTypo>
              <div>
                <strong>Lưu ý:</strong> Những công việc cấp nhỏ hơn công việc
                hiện tại sẽ bị xóa theo.
              </div>
            </div>
          ),
          okText: messages['common.agree'] as string,
          cancelText: messages['common.cancel'] as string,
          onClosable: () => {
            setIsOpenModal(false);
          },
          onCancel: () => {
            setIsOpenModal(false);
          },
          onOk: async () => {
            setModalInfo((pre: any) => ({ ...pre, confirmLoading: true }));
            await dispatch(onDeleteTask(record?.code));
            setIsOpenModal(false);
            // Cập nhật lại theo bug ngày 27/9: reload lại ở trang hiện tại
            handleChangeSearchParams({ ...searchParams });
            setModalInfo((pre: any) => ({ ...pre, confirmLoading: false }));
          },
          disabled: false,
        };
        setModalInfo(modalInfo);
        setIsOpenModal(true);
        break;
      }
    }
  };

  const handleDoubleClickRow = (record: any) => {
    if (permission.includes(TaskPermission.VIEW_DETAIL)) {
      handleAction(TaskAction.VIEW_DETAIL, record);
    } else {
      const toastProps = {
        type: 'error',
        message: 'Thông báo',
        description: 'Bạn không có quyền xem nội dung này.',
      };
      dispatch({ type: SHOW_MESSAGE, payload: toastProps });
    }
  };

  const infoInitial: any = {
    draftString: '',
    type: '',
    action: () => {},
    record: {},
  };
  const [info, setInfo] = useState<{
    draftString: '';
    type: '';
    action: () => void;
    record: any;
    lanesInfo?: any;
  }>(infoInitial);
  const [isOpen, setIsOpen] = useState(false);
  const handleOpenFormModal = () => {
    const newInfo: any = {
      draftString: '',
      type: ActionType.ADD,
      action: () => {
        setIsOpen(false);
        handleChangeSearchParams({ ...searchParams });
      },
      record: null,
      lanesInfo: {
        project: project,
      },
    };
    setInfo(newInfo);
    setIsOpen(true);
  };

  const handleChangeSearchParams = useCallback(
    (params: any) => {
      setSearchParams({
        ...searchParams,
        ...params,
      });
    },
    [searchParams],
  );

  const handleChangeProject = (e: any, option: any) => {
    const { taskDateFilter, sortType, fromDate, isSearchForMe } = searchParams;
    setTimeout(() => {}, 200);
    if (option) {
      const project = {
        value: option.value,
        label: option.label,
      };
      setProject(project);
      setProjectCode(project.value);

      setTimeout(() => {
        handleChangeSearchParams({
          ...searchParams,
          taskDateFilter,
          sortType,
          fromDate,
          isSearchForMe,
          page: 1,
          projectCode: project.value,
          status: [],
        });
      }, 300);
    } else {
      setIsDashboard(false);
      handleChangeSearchParams({
        ...searchParams,
        taskDateFilter,
        sortType,
        fromDate,
        isSearchForMe,
        page: 1,
        projectCode: null,
        status: [],
      });
      setProject(null);
      setProjectCode(null);
    }
  };

  const handleChangeViewMode = useCallback(
    (target: VIEW_MODE, callback: () => void) => {
      switch (target) {
        case VIEW_MODE.KANBAN:
          if (!projectCode) {
            showMessage(
              'error',
              'Vui lòng chọn dự án để xem dưới dạng kanban.',
            );
            return;
          }
          if (isDashboard) {
            showMessage('success', 'Bạn đang xem dưới dạng kanban!');
            return;
          }
          callback();
          setIsDashboard(true);
          break;

        case VIEW_MODE.LIST:
          if (!isDashboard) {
            showMessage('success', 'Bạn đang xem dạng bảng!');
            return;
          }
          callback();
          setIsDashboard(false);
          handleChangeSearchParams({ page: 1 });
          break;
        default:
          break;
      }
    },
    [projectCode, isDashboard, setIsDashboard, handleChangeSearchParams],
  );

  return {
    searchWithDefaultValues,
    total,
    loading,
    columns,
    dataSource,
    current,
    setCurrent,
    info,
    isOpen,
    setIsOpen,
    handleOpenFormModal,
    searchParams,
    handleChangeSearchParams,

    isOpenModal,
    setIsOpenModal,
    modalInfo,

    isDashboard,
    setIsDashboard,

    project,
    projectCode,
    handleChangeProject,

    handleDoubleClickRow,
    handleChangeViewMode,
  };
};

export default useTask;

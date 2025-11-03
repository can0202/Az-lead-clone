import { Col, Image, Menu, message, Row, Tooltip } from 'antd';
import { useEffect, useState } from 'react';
import { AiOutlineEllipsis } from 'react-icons/ai';
import { useDispatch } from 'react-redux';
import { useIntl } from 'react-intl';

import IntlMessages from '@crema/utility/IntlMessages';
import AppTag from 'components/atoms/AppTag';
import { pageSize } from 'shared/constants/AppConst';
import ObjectHelper from 'utils/ObjectHelper';
import AppControlAction from 'components/atoms/AppControlAction';
import {
  onDeleteTask,
  onGetTasks,
  onUpdateStickyTask,
} from 'redux/actions/Task';
import { ActionType, TaskAction } from 'shared/constants/AppVariables';
import { addLeadingZeros } from 'utils/FormUtils';
import AppProgressPercent from 'components/atoms/AppProgressPercent';
import AppTypo from 'components/atoms/AppTypo';
import { getDateTimeString } from 'utils/DateHelper';
import AvatarGroupDisplay from 'components/molecules/AvatarGroupDisplay';
import AppTitleLable from 'components/atoms/AppTitleLable';
import { TaskPermission } from 'shared/constants/AppPermission';
import AppText from 'components/atoms/AppText';
import AppPopover from 'components/atoms/AppPopover';
import { APP_MESSAGE } from 'shared/constants/AppMessage';
import Pin from 'assets/task/pin.svg';
import PinActive from 'assets/task/pin-active-pro.svg';

const useChildTask = (
  permission: Array<string>,
  record: any,
  activeValue: string,
  fetchTaskDetails: (code: string) => Promise<void>,
  setModalInfo?: (data: any) => void,
) => {
  const { messages } = useIntl();
  const dispatch = useDispatch();
  const [loading, setLoading] = useState(false);
  const [isOpen, setIsOpen] = useState(false);
  const [modalData, setModalData] = useState<any>({
    title: '',
    description: '',
    submitText: '',
    closeText: '',
    handleClose: () => {},
    handleSubmit: () => {},
    onClosable: () => {
      setIsOpen(false);
    },
    disabled: true,
  });
  const [total, setTotal] = useState(0);
  const [currentPage, setCurrentPage] = useState(1);
  const [dataSource, setDataSource] = useState<Array<any> | undefined>(
    undefined,
  );
  const [searchWithDefaultValues, setSearchWithDefaultValues] = useState(true);
  const [isSearchAll, setIsSearchAll] = useState(true);

  const [searchParams, setSearchParams] = useState<{
    page: number;
    pageSize: number;
    searchText: string;
    status: string;
    fromDate: any;
    toDate: any;
    sortType: number;
  }>({
    page: 1,
    pageSize: pageSize.DEFAULT,
    searchText: '',
    status: '',
    fromDate: '',
    toDate: '',
    sortType: 1,
  });

  const columns: any = [
    {
      title: 'STT',
      dataIndex: 'index',
      textAlign: 'center',
      render: (text, record) => {
        const index = record?.index;
        return (
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            {addLeadingZeros(
              index,
              index.toString().length + (2 - index.toString().length),
            )}
          </div>
        );
      },
      width: 60,
      align: 'center',
    },
    {
      title: <IntlMessages id="common.code" />,
      width: 120,
      dataIndex: 'code',
      key: 'code',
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
                  src={PinActive.src}
                  alt=""
                  preview={false}
                  style={{ cursor: 'pointer' }}
                  onClick={handleClick}
                  onDoubleClick={handleDoubleClick}
                />
              ) : (
                <Image
                  src={Pin.src}
                  alt=""
                  preview={false}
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
      // render: (_: any, record: any) => {
      //   return (
      //     <Tooltip title={record?.code}>
      //       <AppText ellipsis>{record?.code}</AppText>
      //     </Tooltip>
      //   );
      // },
    },
    {
      title: 'Tên',
      dataIndex: 'name',
      key: '4',
      width: 150,
      render: (_: any, record: any) => {
        return (
          <Tooltip title={record?.name}>
            <div className="ellipsis-text">{record?.name}</div>
          </Tooltip>
        );
      },
    },

    // {
    //   title: 'Người thực hiện',
    //   dataIndex: 'personCharge',
    //   key: '7',
    //   width: 150,
    //   render: (_: any, record: any) => {
    //     const assignees: Array<any> = record?.assignees ?? [];
    //     return (
    //       <div
    //         style={{
    //           display: 'flex',
    //           alignItems: 'center',
    //           justifyContent: 'center',
    //         }}
    //       >
    //         <AvatarGroupDisplay items={assignees} maxCount={3} />
    //       </div>
    //     );
    //   },
    // },

    {
      title: <IntlMessages id="common.project" />,
      dataIndex: 'project',
      key: 'project',
      width: 100,
      render: (text, record) => {
        return (
          <Tooltip title={record?.project?.name}>
            <AppText ellipsis>{record?.project?.name}</AppText>
          </Tooltip>
        );
      },
    },
    {
      title: <IntlMessages id="common.status" />,
      dataIndex: 'workflowStatus',
      key: 'workflowStatus',
      width: 140,
      render: (text, record) => {
        return (
          <Tooltip title={record?.workflowStatus?.name}>
            <AppTag
              title={record?.workflowStatus?.name}
              color={record?.workflowStatus?.color}
            />
          </Tooltip>
        );
      },
    },
    {
      title: <IntlMessages id="common.startDate" />,
      dataIndex: 'startDate',
      key: '5',
      width: 150,
      render: (_: any, record: any) => {
        return (
          <Tooltip title={record?.startDate ?? ''}>
            <AppText ellipsis>{getDateTimeString(record?.startDate)}</AppText>
          </Tooltip>
        );
      },
    },
    {
      title: <IntlMessages id="common.endDate" />,
      dataIndex: 'endDate',
      key: '6',
      width: 150,
      render: (_: any, record: any) => {
        return (
          <Tooltip title={record?.endDate ?? ''}>
            <AppText ellipsis>{getDateTimeString(record?.endDate)}</AppText>
          </Tooltip>
        );
      },
    },
    {
      title: 'Tiến độ',
      dataIndex: 'progress',
      key: '8',
      width: 120,
      render: (_: any, record: any) => {
        return (
          <div>
            <Tooltip title={`${record?.progress ?? 0}%`}>
              <div className="ellipsis-text">
                <AppProgressPercent percent={record?.progress ?? 0} />
              </div>
            </Tooltip>
          </div>
        );
      },
    },
    {
      title: <IntlMessages id="common.priority" />,
      dataIndex: 'priority',
      key: 'priority',
      width: 100,
      render: (text, record) => {
        return (
          <Tooltip title={record?.priority?.name}>
            {record?.priority?.name ? (
              <AppTag
                title={record?.priority?.name}
                color={record?.priority?.color}
              />
            ) : (
              '-'
            )}
          </Tooltip>
        );
      },
    },
    {
      title: 'Thao tác',
      key: 'action',
      width: 80,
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
            >
              {permission?.includes(TaskPermission.VIEW_DETAIL) && (
                <Menu.Item key={TaskAction.VIEW_DETAIL}>
                  <AppControlAction variant="view" />
                  <IntlMessages id="common.viewDetail" />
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
          <AppPopover content={content} placement="topLeft" zIndex={99}>
            <AiOutlineEllipsis
              onClick={(e) => e.stopPropagation()}
              style={{ cursor: 'pointer', fontSize: '22px' }}
            />
          </AppPopover>
        );
      },
    },
  ];

  useEffect(() => {
    if (activeValue === '1') {
      const fetchChildTasks = async () => {
        const taskCode = record?.code;
        if (!taskCode) return;
        setLoading(true);
        const isSearchAll = ObjectHelper.isEmpty(searchParams, [
          'page',
          'pageSize',
        ]);
        setIsSearchAll(isSearchAll);
        const newSearchParams = {
          ...searchParams,
          taskCode: taskCode,
          isSubTaskMode: true,
          fromDate: searchParams?.fromDate,
          toDate: searchParams?.toDate,
          status: searchParams?.status,
        };
        const res: any = await dispatch(onGetTasks(newSearchParams));
        const total = res?.total;
        setTotal(total);
        const dataSource: Array<any> = [];
        const currentPage = res?.currentPage || 1;
        const elements: Array<any> = res?.elements ?? [];
        elements.forEach((item: any, index: number) => {
          dataSource.push({
            ...item,
            index: (currentPage - 1) * pageSize.DEFAULT + index + 1,
            participant: item?.participant,
            files: item?.files,
            status: item?.status,
            key: item?.code ? item?.code : index,
          });
        });
        setCurrentPage(currentPage);
        setDataSource(dataSource);
        setLoading(false);
      };
      fetchChildTasks();
    }
  }, [record, searchParams, activeValue]);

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

  const handleAction = async (key: string, record: any) => {
    switch (key) {
      case TaskAction.VIEW_DETAIL: {
        if (permission?.includes(TaskPermission.VIEW_DETAIL)) {
          const code = record?.code;
          fetchTaskDetails(code);
          setModalInfo?.((pre) => {
            return {
              ...pre,
              title: (
                <AppTitleLable
                  title={messages['common.taskInfo'] as string}
                  recordTitle={code}
                />
              ),
            };
          });
        } else {
          message.error(APP_MESSAGE.NO_ACCESS);
        }
        break;
      }
      case TaskAction.DELETE: {
        // Delete task
        const modalInfo = {
          title: 'Xác nhận',
          description: (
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
          submitText: messages['common.agree'],
          closeText: messages['common.cancel'],
          handleClose: () => {
            setIsOpen(false);
          },
          handleSubmit: async () => {
            await dispatch(onDeleteTask(record?.code));
            setIsOpen(false);
            handleChangeSearchParams({ ...searchParams });
          },
          disabled: false,
        };
        setModalData(modalInfo);
        setIsOpen(true);
        break;
      }
    }
  };

  const handleChangeSearchParams = (values: any) => {
    const newSearchParams = {
      ...searchParams,
      ...values,
    };
    const searchWithDefaultValues = ObjectHelper.isEmpty(newSearchParams, [
      'page',
      'pageSize',
      'sortType',
    ]);
    setSearchWithDefaultValues(searchWithDefaultValues);
    setSearchParams(newSearchParams);
  };

  const [isOpenTaskModal, setIsOpenTaskModal] = useState(false);
  const [info, setInfo] = useState<any>({});
  const handleAddChildTask = () => {
    const project = record?.project
      ? {
          value: record?.project?.code,
          label: record?.project?.name,
        }
      : null;
    const parentTask =
      record?.code && record?.name
        ? {
            value: record?.code,
            label: record?.name,
          }
        : null;
    const info: any = {
      draftString: '',
      type: ActionType.ADD,
      action: () => {
        setIsOpenTaskModal(false);
        handleChangeSearchParams({ page: 1 });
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
    setIsOpenTaskModal(true);
  };

  const handleDoubleClick = (record: any) => {
    handleAction(TaskAction.VIEW_DETAIL, record);
  };

  return {
    isSearchAll,
    loading,
    total,
    columns,
    dataSource,
    currentPage,
    setCurrentPage,
    handleChangeSearchParams,
    isOpen,
    setIsOpen,
    modalData,

    isOpenTaskModal,
    setIsOpenTaskModal,
    info,
    handleAddChildTask,
    handleDoubleClick,
    searchWithDefaultValues,
  };
};

export default useChildTask;

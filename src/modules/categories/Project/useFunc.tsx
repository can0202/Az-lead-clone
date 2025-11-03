import { Menu, Tooltip } from 'antd';
import { useCallback, useEffect, useState } from 'react';
import { AiOutlineEllipsis } from 'react-icons/ai';
import { useIntl } from 'react-intl';
import { useDispatch } from 'react-redux';

import IntlMessages from '@crema/utility/IntlMessages';
import AppControlAction from 'components/atoms/AppControlAction';
import AppParagraph from 'components/atoms/AppPharagraph';
import AppPopover from 'components/atoms/AppPopover';
import AppTag from 'components/atoms/AppTag';
import AppText from 'components/atoms/AppText';
import { onDeleteProject, onGetProjects } from 'redux/actions/Project';
import { ProjectAction } from 'shared/constants/AppActions';
import { pageSize } from 'shared/constants/AppConst';
import { ProjectPermission } from 'shared/constants/AppPermission';
import { ProjectStatus } from 'shared/constants/AppStatus';
import { ActionType } from 'shared/constants/AppVariables';
import { getDateTimeString } from 'utils/DateHelper';
import { addLeadingZeros } from 'utils/FormUtils';
import ObjectHelper from 'utils/ObjectHelper';
import { AppModalProps } from 'components/molecules/AppModalV3';

const useProject = (permission: Array<string>) => {
  const { messages } = useIntl();
  const dispatch = useDispatch();
  // App Modal
  const [modalProps, setModalProps] = useState<AppModalProps>();
  const [total, setTotal] = useState(0);
  const [current, setCurrent] = useState(1);
  const [dataSource, setDataSource] = useState<Array<any> | undefined>(
    undefined,
  );
  const [loading, setLoading] = useState(false);
  const [isSearchAll, setIsSearchAll] = useState(true);
  const [searchParams, setSearchParams] = useState({
    page: 1,
    pageSize: pageSize.DEFAULT,
    searchText: '',
    usedStatus: '',
    workFlow: [],
  });

  const initialColumns: any = [
    {
      title: 'STT',
      dataIndex: 'index',
      align: 'center',
      width: 50,
    },
    {
      index: 'code',
      title: <IntlMessages id="common.code" />,
      width: 60,
      dataIndex: 'code',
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
      title: <IntlMessages id="common.name" />,
      width: 120,
      dataIndex: 'name',
      ellipsis: {
        showTitle: false,
      },
      render: (_: any, record: any) => {
        return (
          <Tooltip title={record?.name}>
            <div className="ellipsis-text">{record?.name}</div>
          </Tooltip>
        );
      },
    },
    {
      index: '3',
      title: <IntlMessages id="common.workflow" />,
      width: 120,
      dataIndex: 'workflow',
      ellipsis: {
        showTitle: false,
      },
      render: (_: any, record: any) => {
        return (
          <Tooltip title={record?.workflow?.name}>
            <div className="ellipsis-text">{record?.workflow?.name}</div>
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
            <AppText ellipsis> {getDateTimeString(record?.endDate)}</AppText>
          </Tooltip>
        );
      },
    },
    {
      index: '4',
      title: <IntlMessages id="common.numberOfPersonnel" />,
      width: 150,
      dataIndex: 'size',
      ellipsis: {
        showTitle: false,
      },
      render: (_: any, record: any) => {
        return (
          <Tooltip title={record?.size}>
            <div className="ellipsis-text">{record?.size}</div>
          </Tooltip>
        );
      },
    },
    {
      title: <IntlMessages id="common.status" />,
      dataIndex: 'status',
      key: 'status',
      width: 100,
      render: (_, record) => {
        return (
          <AppTag
            title={`${record?.status?.name ?? 'Trống'}`}
            color={`${record?.status?.color ?? '#000000'}`}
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
        const isSystem = record?.isSystem;
        const content = (
          <div style={{ display: 'flex' }}>
            <Menu
              className="popover-menu"
              onDoubleClick={(e) => {
                e.stopPropagation();
              }}
              onClick={(e) => {
                // e.domEvent.stopPropagation(); Đóng để tắt popover
                handleAction(e.key, record);
              }}
            >
              {permission?.includes(ProjectPermission.VIEW_DETAIL) && (
                <Menu.Item key={ProjectAction.VIEW_DETAIL}>
                  <AppControlAction variant="view" />
                  <IntlMessages id="common.viewDetail" />
                </Menu.Item>
              )}
              {permission?.includes(ProjectPermission.EDIT) && (
                <Menu.Item
                  key={ProjectAction.EDIT}
                  // Cập nhật 06/09: được chỉnh sửa khi Mới/ Đang diễn ra (trừ dự án chung)
                  disabled={
                    record?.status?.code == ProjectStatus.END || isSystem
                  }
                >
                  <AppControlAction variant="edit" />
                  <IntlMessages id="common.edit" />
                </Menu.Item>
              )}
              {permission?.includes(ProjectPermission.DELETE) && (
                <Menu.Item
                  key={ProjectAction.DELETE}
                  // Cập nhật 04/09: chỉ xóa ở dự án có trạng thái Mới (Trừ dự án chung).
                  // Và khi xóa sẽ check đã có dữ lieu liên quan phát sinh chưa, nếu có rồi sẽ không cho xóa
                  // Cập nhật 06/09: chỉ xóa ở dự án có trạng thái Mới (Trừ dự án chung).
                  // Cập nhật 02/10: thêm cờ để biết là dự án chung isSystem
                  disabled={
                    record?.status?.code != ProjectStatus.NEW || isSystem
                  }
                >
                  <AppControlAction variant="delete" />
                  <IntlMessages id="common.delete" />
                </Menu.Item>
              )}
            </Menu>
          </div>
        );
        return (
          <AppPopover content={content} placement="bottom">
            <AiOutlineEllipsis
              style={{ cursor: 'pointer', fontSize: '22px' }}
            />
          </AppPopover>
        );
      },
    },
  ];
  const [columns, setColumns] = useState<any>(initialColumns);

  useEffect(() => {
    const fetchProject = async () => {
      setLoading(true);
      const isSearchAll = ObjectHelper.isEmpty(searchParams, [
        'page',
        'pageSize',
      ]);
      setIsSearchAll(isSearchAll);
      const res: any = await dispatch(onGetProjects(searchParams));
      const dateSource: Array<any> = [];
      const elements = res?.elements ?? [];
      const current = res?.currentPage ?? 1;
      elements?.forEach((item: any, index: number) => {
        const page = (current - 1) * pageSize.DEFAULT + index + 1;
        dateSource?.push({
          ...item,
          index: addLeadingZeros(
            page,
            page.toString().length + (1 - page.toString().length),
          ),
          key: item?.code ? item?.code : index,
        });
      });
      setTotal(res?.total ?? 0);
      setDataSource(dateSource);
      setCurrent(res?.currentPage ?? 1);
      setColumns(initialColumns);
      setLoading(false);
    };
    fetchProject();
  }, [searchParams]);

  const handleAction = async (key: any, record: any) => {
    switch (key) {
      case ProjectAction.VIEW_DETAIL: {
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
      case ProjectAction.EDIT: {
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
      case ProjectAction.DELETE: {
        // Delete project
        const modalProps: AppModalProps = {
          open: true,
          title: messages['common.submit'] as string,
          children: (
            <AppParagraph>
              Bạn có chắc chắn muốn xóa dự án{' '}
              <strong>{`${record?.code} - ${record?.name} `}</strong>không?
            </AppParagraph>
          ),
          okText: messages['common.agree'] as string,
          cancelText: messages['common.cancel'] as string,
          onCancel: () => {
            setModalProps((pre) => ({ ...pre, open: false }));
          },
          onOk: async () => {
            setModalProps((pre) => ({ ...pre, confirmLoading: true }));
            const projectCode = record?.code;
            await dispatch(onDeleteProject(projectCode));
            setModalProps((pre) => ({
              ...pre,
              confirmLoading: false,
              open: false,
            }));
            handleChangeSearchParams({ ...searchParams });
          },
        };
        setModalProps(modalProps);
        break;
      }
    }
  };
  const [info, setInfo] = useState<{
    draftString: '';
    type: '';
    action: () => void;
    record: any;
  }>({
    draftString: '',
    type: '',
    action: () => {},
    record: {},
  });
  const [isOpen, setIsOpen] = useState(false);
  const handleOpenFormModal = () => {
    const info: any = {
      draftString: '',
      type: ActionType.ADD,
      action: () => {
        setIsOpen(false);
        handleChangeSearchParams({ ...searchParams });
      },
      record: null,
    };

    setInfo(info);
    setIsOpen(true);
  };

  const handleChangeSearchParams = (params: any) => {
    setSearchParams({
      ...searchParams,
      ...params,
    });
  };

  const handleDoubleClick = useCallback((record: any) => {
    handleAction(ProjectAction.VIEW_DETAIL, record);
  }, []);
  return {
    isSearchAll,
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
    handleChangeSearchParams,

    modalProps,
    handleDoubleClick,
  };
};

export default useProject;

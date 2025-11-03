import { Menu, Tooltip } from 'antd';
import { useEffect, useState } from 'react';
import { AiOutlineEllipsis } from 'react-icons/ai';
import { useIntl } from 'react-intl';
import { useDispatch } from 'react-redux';

import IntlMessages from '@crema/utility/IntlMessages';
import AppControlAction from 'components/atoms/AppControlAction';
import AppParagraph from 'components/atoms/AppPharagraph';
import AppPopover from 'components/atoms/AppPopover';
import AppTag from 'components/atoms/AppTag';
import AppText from 'components/atoms/AppText';
import ObjectHelper from 'utils/ObjectHelper';
import { AppModalProps } from 'components/molecules/AppModalV3';
import { onDeleteWorkflow, onSearchWorkflow } from 'redux/actions/Workflow';
import { WorkFlowsAction } from 'shared/constants/AppActions';
import { pageSize } from 'shared/constants/AppConst';
import { WorkFlowsPermission } from 'shared/constants/AppPermission';
import { ActionType, DraftStrings } from 'shared/constants/AppVariables';
import { addLeadingZeros } from 'utils/FormUtils';

const useWorkFlow = (permission: Array<string>) => {
  const { messages } = useIntl();
  const dispatch = useDispatch();
  const [total, setTotal] = useState(0);
  const [current, setCurrent] = useState(1);
  const [dataSource, setDataSource] = useState<Array<any> | undefined>(
    undefined,
  );
  const [isSearchAll, setIsSearchAll] = useState(true);
  const [modalProps, setModalProps] = useState<AppModalProps>();
  const [loading, setLoading] = useState(false);
  const [searchParams, setSearchParams] = useState({
    page: 1,
    pageSize: pageSize.DEFAULT,
    searchText: '',
  });
  const [info, setInfo] = useState<{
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
  const [workFlowModalOpen, setWorkFlowModalOpen] = useState(false);

  const initialColumns = [
    {
      title: 'STT',
      dataIndex: 'index',
      width: 50,
      align: 'center',
    },
    {
      index: 'code',
      title: <IntlMessages id="common.code" />,
      width: 100,
      dataIndex: 'code',

      render: (_: any, record: any) => {
        return (
          <Tooltip title={record?.code}>
            <AppText ellipsis>{record?.code ?? '-'}</AppText>
          </Tooltip>
        );
      },
    },
    {
      index: '2',
      title: 'Tên',
      width: 150,
      dataIndex: 'name',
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
      index: '3',
      title: 'Mô tả',
      dataIndex: 'description',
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
      index: '4',
      title: messages['common.status'] as string,
      dataIndex: 'configDataType',
      width: 120,
      ellipsis: {
        showTitle: false,
      },
      render: (text, record) => {
        return (
          <AppTag
            title={record?.usedStatus?.name ?? 'Trống'}
            color={`${record?.usedStatus?.color ?? 'bdbdbd'}`}
          />
        );
      },
    },
    {
      title: 'Thao tác',
      key: '5',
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
              {permission?.includes(WorkFlowsPermission.VIEW_DETAIL) && (
                <Menu.Item key={WorkFlowsAction.VIEW_DETAIL}>
                  <AppControlAction variant="view" />
                  <IntlMessages id="common.viewDetail" />
                </Menu.Item>
              )}
              {permission?.includes(WorkFlowsPermission.EDIT) && (
                <Menu.Item key={WorkFlowsAction.EDIT}>
                  <AppControlAction variant="edit" />
                  <IntlMessages id="common.edit" />
                </Menu.Item>
              )}
              {permission?.includes(WorkFlowsPermission.DELETE) && (
                <Menu.Item
                  key={WorkFlowsAction.DELETE}
                  disabled={record?.usedStatus?.code === '2'}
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
              onClick={(e) => e.stopPropagation()}
              style={{ cursor: 'pointer', fontSize: '22px' }}
            />
          </AppPopover>
        );
      },
    },
  ];
  const [columns, setColumns] = useState<any>(initialColumns);

  const handleAction = async (key: any, record: any) => {
    switch (key) {
      case WorkFlowsAction.VIEW_DETAIL: {
        // View detail work flow
        const info = {
          draftString: DraftStrings.property,
          type: ActionType.VIEW,
          action: () => {
            setWorkFlowModalOpen(false);
          },
          record: record,
        };
        setInfo(info);
        setWorkFlowModalOpen(true);
        break;
      }
      case WorkFlowsAction.EDIT: {
        // Edit work flow
        const info = {
          draftString: DraftStrings.property,
          type: ActionType.EDIT,
          action: () => {
            setWorkFlowModalOpen(false);
            handleChangeSearchParams({
              ...searchParams,
            });
          },
          record: record,
        };
        setInfo(info);
        setWorkFlowModalOpen(true);
        break;
      }
      case WorkFlowsAction.DELETE: {
        // Delete work flow
        const modalProps: AppModalProps = {
          open: true,
          title: 'Xác nhận',
          children: (
            <AppParagraph>
              Bạn có chắc chắn muốn xóa quy trình công việc{' '}
              <strong>{`${record?.code} - ${record?.name} `}</strong>không?
            </AppParagraph>
          ),
          okText: messages['common.agree'] as string,
          cancelText: messages['common.cancel'] as string,
          onClosable: () => {
            handleChangeModalProps({
              open: false,
            });
          },
          onCancel: () => {
            handleChangeModalProps({
              open: false,
            });
          },
          onOk: async () => {
            handleChangeModalProps({
              confirmLoading: true,
            });
            const workflowCode = record?.code;
            await dispatch(onDeleteWorkflow(workflowCode));
            handleChangeSearchParams({ ...searchParams });
            handleChangeModalProps({
              confirmLoading: false,
              open: false,
            });
          },
        };
        setModalProps(modalProps);
        break;
      }
      default:
        break;
    }
  };

  const handleOpenWorkflowModal = () => {
    const info = {
      draftString: DraftStrings.property,
      type: ActionType.ADD,
      action: () => {
        setWorkFlowModalOpen(false);
        handleChangeSearchParams({ ...searchParams });
      },
      record: null,
    };
    setInfo(info);
    setWorkFlowModalOpen(true);
  };

  useEffect(() => {
    const fetchWorkflows = async () => {
      setLoading(true);
      const isSearchAll = ObjectHelper.isEmpty(searchParams, [
        'page',
        'pageSize',
      ]);
      setIsSearchAll(isSearchAll);
      const res: any = await dispatch(onSearchWorkflow(searchParams));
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
      setColumns(initialColumns);
      setDataSource(dateSource);
      setCurrent(res?.currentPage ?? 1);
      setTotal(res?.total ?? 0);
      setLoading(false);
    };
    fetchWorkflows();
  }, [searchParams]);

  const handleChangeSearchParams = (params: any) => {
    setSearchParams((pre) => ({ ...pre, ...params }));
  };

  const handleChangeModalProps = (props: AppModalProps) => {
    setModalProps((pre) => ({ ...pre, ...props }));
  };

  const handleDoubleClickRow = (record: any) => {
    handleAction(WorkFlowsAction.VIEW_DETAIL, record);
  };
  return {
    isSearchAll,
    loading,
    total,
    columns,
    dataSource,
    current,
    setCurrent,
    workFlowModalOpen,
    setWorkFlowModalOpen,
    info,
    handleOpenWorkflowModal,
    handleChangeSearchParams,

    modalProps,
    handleDoubleClickRow,
  };
};

export default useWorkFlow;

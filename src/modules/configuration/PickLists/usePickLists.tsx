import { useEffect, useState } from 'react';
import { AiOutlineEllipsis } from 'react-icons/ai';
import { useIntl } from 'react-intl';
import { useDispatch } from 'react-redux';
import { Menu, Tooltip } from 'antd';

import { addLeadingZeros } from 'utils/FormUtils';
import { ActionType, DraftStrings } from 'shared/constants/AppVariables';
import { PickListPermission } from 'shared/constants/AppPermission';
import { pageSize } from 'shared/constants/AppConst';
import { PickListAction } from 'shared/constants/AppActions';
import { onDeletePickList, onGetPickLists } from 'redux/actions/PickList';
import IntlMessages from '@crema/utility/IntlMessages';
import AppControlAction from 'components/atoms/AppControlAction';
import AppPopover from 'components/atoms/AppPopover';
import AppTag from 'components/atoms/AppTag';
import AppText from 'components/atoms/AppText';
import ObjectHelper from 'utils/ObjectHelper';
import { AppModalProps } from 'components/molecules/AppModalV3';
import AppTypo from 'components/atoms/AppTypo';

import { PICKLIST_STATUS } from './type';

const usePickLists = (permission: Array<string>) => {
  const { messages } = useIntl();
  const dispatch = useDispatch();
  const [total, setTotal] = useState(0);
  const [current, setCurrent] = useState(1);
  const [dataSource, setDataSource] = useState<Array<any> | undefined>(
    undefined,
  );
  const [loading, setLoading] = useState(false);
  const [isSearchAll, setIsSearchAll] = useState(true);
  const [isRefresh, setIsRefresh] = useState(false);
  const [searchParams, setSearchParams] = useState({
    page: 1,
    pageSize: pageSize.DEFAULT,
    searchText: '',
  });
  // App Modal
  const [modalProps, setModalProps] = useState<AppModalProps>();
  // PickList Modal
  const [pickListModalInfo, setPickListModalInfo] = useState<{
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

  const [pickListModalOpen, setPickListModalOpen] = useState(false);
  const handleOpenPickListModal = () => {
    const info = {
      draftString: DraftStrings.pickList,
      type: ActionType.ADD,
      action: () => {
        setPickListModalOpen(false);
        setIsRefresh((pre) => !pre);
      },
      record: null,
    };
    setPickListModalInfo(info);
    setPickListModalOpen(true);
  };
  const handleAction = async (key: any, record: any) => {
    switch (key) {
      case PickListAction.VIEW_DETAIL: {
        // View detail pick list
        const info = {
          draftString: DraftStrings.pickList,
          type: ActionType.VIEW,
          action: () => {
            setPickListModalOpen(false);
            setIsRefresh((pre) => !pre);
          },
          record: record,
        };
        setPickListModalInfo(info);
        setPickListModalOpen(true);
        break;
      }
      case PickListAction.EDIT: {
        // Edit pick list
        const info = {
          draftString: DraftStrings.pickList,
          type: ActionType.EDIT,
          action: () => {
            setPickListModalOpen(false);
            setIsRefresh((pre) => !pre);
          },
          record: record,
        };
        setPickListModalInfo(info);
        setPickListModalOpen(true);
        break;
      }
      case PickListAction.DELETE: {
        // Delete pick list
        const modalProps: AppModalProps = {
          open: true,
          title: 'Xác nhận',
          children: (
            <AppTypo variant="p-md-reg">
              Bạn có chắc chắn muốn xóa danh sách{' '}
              <strong>{`${record?.code} - ${record?.name} `}</strong>không?
            </AppTypo>
          ),
          okText: messages['common.agree'] as string,
          cancelText: messages['common.cancel'] as string,
          onCancel: () => {
            handleChangeModalProps({ open: false });
          },
          onClosable: () => {
            handleChangeModalProps({ open: false });
          },
          onOk: async () => {
            handleChangeModalProps({ confirmLoading: true });
            const pickListCode = record.code;
            await dispatch(onDeletePickList(pickListCode));
            handleChangeModalProps({ open: false, confirmLoading: false });
            setIsRefresh((pre) => !pre);
          },
        };
        setModalProps(modalProps);
        handleChangeModalProps({ open: true });
        break;
      }
    }
  };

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
      width: 50,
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
            <AppText ellipsis>{record?.name}</AppText>
          </Tooltip>
        );
      },
    },
    {
      index: '3',
      title: 'Mô tả',
      dataIndex: 'description',
      width: 160,
      ellipsis: {
        showTitle: false,
      },
      render: (_: any, record: any) => {
        return (
          <Tooltip title={record?.description}>
            <AppText ellipsis>{record?.description}</AppText>
          </Tooltip>
        );
      },
    },
    {
      title: <IntlMessages id="common.status" />,
      dataIndex: 'status',
      key: 'status',
      width: 100,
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
      width: 100,
      dataIndex: 'action',
      align: 'center',
      render: (_: any, record: any) => {
        const status: PICKLIST_STATUS = record?.usedStatus
          .code as PICKLIST_STATUS;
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
              {permission?.includes(PickListPermission.VIEW_DETAIL) && (
                <Menu.Item key={PickListAction.VIEW_DETAIL}>
                  <AppControlAction variant="view" />
                  <IntlMessages id="common.viewDetail" />
                </Menu.Item>
              )}
              {!record?.isSystem && (
                <>
                  {permission?.includes(PickListPermission.EDIT) && (
                    <Menu.Item
                      key={PickListAction.EDIT}
                      disabled={status === PICKLIST_STATUS.IN_USE}
                    >
                      <AppControlAction variant="edit" />{' '}
                      <IntlMessages id="common.edit" />
                    </Menu.Item>
                  )}
                  {permission?.includes(PickListPermission.DELETE) && (
                    <Menu.Item
                      key={PickListAction.DELETE}
                      disabled={status === PICKLIST_STATUS.IN_USE}
                    >
                      <AppControlAction variant="delete" />
                      <IntlMessages id="common.delete" />
                    </Menu.Item>
                  )}
                </>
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

  useEffect(() => {
    const fetchPickLists = async () => {
      setLoading(true);
      const isSearchAll = ObjectHelper.isEmpty(searchParams, [
        'page',
        'pageSize',
      ]);
      setIsSearchAll(isSearchAll);
      const res: any = await dispatch(onGetPickLists(searchParams));
      const dateSource: Array<any> = [];
      const elements = res?.elements ?? [];
      const current = res?.currentPage ?? 1;
      elements?.forEach((item: any, index: number) => {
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
    fetchPickLists();
  }, [searchParams, isRefresh]);

  const handleChangeSearchParams = (params: any) => {
    setSearchParams({
      ...searchParams,
      ...params,
    });
  };

  const handleChangeModalProps = (props: AppModalProps) => {
    setModalProps((pre) => ({ ...pre, ...props }));
  };

  const handleDoubleClickRow = (record: any) => {
    handleAction(PickListAction.VIEW_DETAIL, record);
  };
  return {
    isSearchAll,
    loading,
    total,
    columns,
    dataSource,
    current,
    setCurrent,
    pickListModalOpen,
    setPickListModalOpen,

    pickListModalInfo,
    handleOpenPickListModal,
    handleChangeSearchParams,

    modalProps,
    handleDoubleClickRow,
  };
};

export default usePickLists;

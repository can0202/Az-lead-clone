import { Menu, Tooltip } from 'antd';
import { useEffect, useState } from 'react';
import { AiOutlineEllipsis } from 'react-icons/ai';
import { useIntl } from 'react-intl';
import { useDispatch } from 'react-redux';

import IntlMessages from '@crema/utility/IntlMessages';
import AppControlAction from 'components/atoms/AppControlAction';
import AppPopover from 'components/atoms/AppPopover';
import AppTag from 'components/atoms/AppTag';
import AppText from 'components/atoms/AppText';
import { AppModalProps } from 'components/molecules/AppModalV3';
import { onDeleteRole, onGetRoles } from 'redux/actions/Roles';
import { RolesAction } from 'shared/constants/AppActions';
import { pageSize } from 'shared/constants/AppConst';
import { RolesPermission } from 'shared/constants/AppPermission';
import { ActionType, DraftStrings } from 'shared/constants/AppVariables';
import { addLeadingZeros } from 'utils/FormUtils';
import ObjectHelper from 'utils/ObjectHelper';
import AppParagraph from 'components/atoms/AppPharagraph';

const useAuthen = (permission: Array<string>) => {
  const dispatch = useDispatch();
  const { messages } = useIntl();
  const [total, setTotal] = useState(0);
  const [current, setCurrent] = useState(1);
  const [dataSource, setDataSource] = useState<Array<any> | undefined>(
    undefined,
  );
  const [isSearchAll, setIsSearchAll] = useState(true);

  const [loading, setLoading] = useState(false);
  const [searchParams, setSearchParams] = useState({
    page: 1,
    pageSize: pageSize.DEFAULT,
    searchText: '',
    dataTypeCode: [],
    isDisplayUsedStatus: true,
  });

  // App Modal
  const [modalProps, setModalProps] = useState<AppModalProps>();

  const initialColumns: any = [
    {
      title: 'STT',
      dataIndex: 'index',
      align: 'center',
      width: 50,
    },
    {
      index: 'code',
      title: messages['common.code'],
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
      title: messages['common.name'],
      width: 200,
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
      title: messages['common.description'],
      dataIndex: 'description',
      width: 250,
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
      title: messages['common.status'],
      dataIndex: 'status',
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
      title: messages['common.action'],
      dataIndex: 'action',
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
              {permission?.includes(RolesPermission.VIEW_DETAIL) && (
                <Menu.Item key={RolesAction.VIEW_DETAIL}>
                  <AppControlAction variant="view" />
                  <IntlMessages id="common.viewDetail" />
                </Menu.Item>
              )}
              {permission?.includes(RolesPermission.EDIT) && (
                <Menu.Item
                  key={RolesAction.EDIT}
                  disabled={record?.usedStatus?.code === '2'}
                >
                  <AppControlAction variant="edit" />
                  <IntlMessages id="common.edit" />
                </Menu.Item>
              )}
              {permission?.includes(RolesPermission.SET_PERMISSION) && <></>}
              <Menu.Item
                key={RolesAction.SET_PERMISSION}
                disabled={record?.usedStatus?.code === ''}
              >
                <AppControlAction variant="assgin" />
                <IntlMessages id="common.decentralizationOfFunctions" />
              </Menu.Item>
              {permission?.includes(RolesPermission.DELETE) && (
                <Menu.Item
                  key={RolesAction.DELETE}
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

  // PickList Modal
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
  const [authenModalOpen, setAuthenModalOpen] = useState(false);
  const [authenModalPermissionOpen, setAuthenModalPermissionOpen] =
    useState(false);

  const handleAction = async (key: any, record: any) => {
    switch (key) {
      case RolesAction.VIEW_DETAIL: {
        handleOpenAuthenModal(ActionType.VIEW, record);
        setAuthenModalOpen(true);
        break;
      }
      case RolesAction.EDIT: {
        handleOpenAuthenModal(ActionType.EDIT, record);
        setAuthenModalOpen(true);
        break;
      }
      case RolesAction.DELETE: {
        setModalProps({
          open: true,
          title: 'Xác nhận',
          children: (
            <AppParagraph>
              Bạn có chắc chắn muốn xóa quyền{' '}
              <strong>{`${record?.code} - ${record?.name} `}</strong>không?
            </AppParagraph>
          ),
          okText: messages['common.agree'] as string,
          onOk: async () => {
            handleChangeModalProps({ confirmLoading: true });
            await dispatch(onDeleteRole(record.code));
            handleChangeSearchParams({
              ...searchParams,
            });
            handleChangeModalProps({ open: false, confirmLoading: false });
          },
          cancelText: messages['common.cancel'] as string,
          onCancel: () => {
            handleChangeModalProps({ open: false });
          },
          onClosable: () => {
            handleChangeModalProps({ open: false });
          },
          width: 480,
        });

        break;
      }
      case RolesAction.SET_PERMISSION: {
        handleOpenAuthenModal(ActionType.PERMISSION, record);
        setAuthenModalPermissionOpen(true);
        setAuthenModalOpen(false);
        break;
      }
      default:
        break;
    }
  };

  const handleDoubleClickRow = (record: any) => {
    handleAction(RolesAction.VIEW_DETAIL, record);
  };

  const handleOpenAuthenModal = (type: ActionType, record: any) => {
    const info = {
      draftString: DraftStrings.property,
      type: type,
      action: () => {
        handleChangeSearchParams({ ...searchParams });
      },
      record: record,
    };
    setInfo(info);
    setAuthenModalOpen(true);
    setAuthenModalOpen(true);
  };

  useEffect(() => {
    const fetchPickLists = async () => {
      setLoading(true);
      const isSearchAll = ObjectHelper.isEmpty(searchParams, [
        'page',
        'pageSize',
      ]);
      setIsSearchAll(isSearchAll);
      const res: any = await dispatch(onGetRoles(searchParams));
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
    fetchPickLists();
  }, [searchParams]);

  const handleChangeSearchParams = (params: any) => {
    setSearchParams({
      ...searchParams,
      ...params,
    });
  };

  const handleChangeModalProps = (props: AppModalProps) => {
    setModalProps((pre) => ({ ...pre, ...props }));
  };

  return {
    isSearchAll,
    loading,
    total,
    columns,
    dataSource,
    current,
    setCurrent,
    authenModalOpen,
    setAuthenModalOpen,
    authenModalPermissionOpen,
    setAuthenModalPermissionOpen,
    info,
    handleOpenAuthenModal,
    handleChangeSearchParams,
    modalProps,
    handleDoubleClickRow,
  };
};

export default useAuthen;

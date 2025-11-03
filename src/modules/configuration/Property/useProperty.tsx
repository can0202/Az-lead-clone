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
import { onDeleteProperty, onGetPropertyList } from 'redux/actions/Property';
import { PropertiesAction } from 'shared/constants/AppActions';
import { pageSize } from 'shared/constants/AppConst';
import { PropertiesPermission } from 'shared/constants/AppPermission';
import { ActionType, DraftStrings } from 'shared/constants/AppVariables';
import { addLeadingZeros } from 'utils/FormUtils';
import ObjectHelper from 'utils/ObjectHelper';
import AppTypo from 'components/atoms/AppTypo';
import { PropertyFilterProps } from 'types/payload/Property.payload';

const useProperty = (permission: any) => {
  const { messages } = useIntl();
  const dispatch = useDispatch();
  const [total, setTotal] = useState(0);
  const [current, setCurrent] = useState(1);
  const [dataSource, setDataSource] = useState<Array<any> | undefined>(
    undefined,
  );
  const [isSearchAll, setIsSearchAll] = useState(true);

  // App Modal
  const [modalProps, setModalProps] = useState<AppModalProps>();

  const handleAction = async (key: any, record: any) => {
    switch (key) {
      case PropertiesAction.VIEW_DETAIL: {
        // View detail property
        const info = {
          draftString: DraftStrings.property,
          type: ActionType.VIEW,
          action: () => {
            setPropertyModalOpen(false);
          },
          record: record,
        };
        setInfo(info);
        setPropertyModalOpen(true);
        break;
      }
      case PropertiesAction.EDIT: {
        // Edit property
        const info = {
          draftString: DraftStrings.property,
          type: ActionType.EDIT,
          action: () => {
            setPropertyModalOpen(false);
            handleChangeSearchParams({
              ...searchParams,
            });
          },
          record: record,
        };
        setInfo(info);
        setPropertyModalOpen(true);
        break;
      }
      case PropertiesAction.DELETE: {
        // Delete property
        setModalProps({
          open: true,
          title: messages['common.submit'] as string,
          children: (
            <AppTypo variant="p-md-reg">
              Bạn có chắc chắn muốn xóa thuộc tính{' '}
              <strong>{`${record?.code} - ${record?.name}`}</strong> không?
            </AppTypo>
          ),
          okText: messages['common.agree'] as string,
          onOk: async () => {
            handleChangeModalProps({ confirmLoading: true });
            await dispatch(onDeleteProperty(record.code));
            handleChangeSearchParams({
              ...searchParams,
            });
            handleChangeModalProps({ confirmLoading: false, open: false });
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
      default:
        break;
    }
  };

  const initialColumns = [
    {
      title: 'STT',
      dataIndex: 'index',
      width: 88,
      align: 'center',
    },
    {
      index: 'code',
      title: <IntlMessages id="common.code" />,
      width: 160,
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
      title: 'Tên',
      width: 250,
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
      title: 'Loại dữ liệu',
      dataIndex: 'configDataType',
      width: 150,
      ellipsis: {
        showTitle: false,
      },
      render: (_: any, record: any) => {
        return (
          <Tooltip title={record?.configDataType?.name}>
            <AppText ellipsis>{record?.configDataType?.name ?? '-'}</AppText>
          </Tooltip>
        );
      },
    },
    {
      index: '5',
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
      fixed: 'right',
      align: 'center',
      render: (_: any, record: any) => {
        const content = (
          <div style={{ display: 'flex' }}>
            <Menu
              className="popover-menu"
              onClick={(e) => {
                // e.domEvent.stopPropagation(); Đóng để tắt popover
                handleAction(e.key, record);
              }}
              onDoubleClick={(e) => e.stopPropagation()}
            >
              {permission?.includes(PropertiesPermission.VIEW_DETAIL) && (
                <Menu.Item key={PropertiesAction.VIEW_DETAIL}>
                  <AppControlAction variant="view" />
                  <IntlMessages id="common.viewDetail" />
                </Menu.Item>
              )}
              {/* Cập nhật 04/10. Có thể chỉnh sửa thuộc tính người dùng tạo dù đã được sử dụng */}
              {permission?.includes(PropertiesPermission.EDIT) && (
                <Menu.Item
                  key={PropertiesAction.EDIT}
                  disabled={record?.isSystem == true}
                >
                  <AppControlAction variant="edit" />
                  <IntlMessages id="common.edit" />
                </Menu.Item>
              )}
              {permission?.includes(PropertiesPermission.DELETE) && (
                <Menu.Item
                  key={PropertiesAction.DELETE}
                  disabled={
                    record?.usedStatus?.code == '2' || record?.isSystem == true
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
  const [propertyModalOpen, setPropertyModalOpen] = useState(false);
  const handleOpenPropertyModal = () => {
    const info = {
      draftString: DraftStrings.property,
      type: ActionType.ADD,
      action: () => {
        setPropertyModalOpen(false);
        handleChangeSearchParams({ ...searchParams, page: 1 });
      },
      record: null,
    };
    setInfo(info);
    setPropertyModalOpen(true);
  };

  const [loading, setLoading] = useState(false);
  const [searchParams, setSearchParams] = useState<PropertyFilterProps>({
    page: 1,
    pageSize: pageSize.DEFAULT,
    searchText: '',
    dataTypeCode: [],
    isSystem: ['1'],
  });

  useEffect(() => {
    const fetchPickLists = async () => {
      setLoading(true);
      const isSearchAll = ObjectHelper.isEmpty(searchParams, [
        'page',
        'pageSize',
      ]);
      setIsSearchAll(isSearchAll);
      const res: any = await dispatch(onGetPropertyList(searchParams));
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

  const handleDoubleClickRow = (record: any) => {
    handleAction(PropertiesAction.VIEW_DETAIL, record);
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
    propertyModalOpen,
    setPropertyModalOpen,
    info,
    handleOpenPropertyModal,
    handleChangeSearchParams,
    modalProps,
    handleDoubleClickRow,
  };
};

export default useProperty;

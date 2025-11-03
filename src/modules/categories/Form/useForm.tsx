import { Menu, Tooltip } from 'antd';
import { useCallback, useEffect, useState } from 'react';
import { AiOutlineEllipsis } from 'react-icons/ai';
import { useIntl } from 'react-intl';
import { useDispatch } from 'react-redux';

import IntlMessages from '@crema/utility/IntlMessages';
import AppControlAction from 'components/atoms/AppControlAction';
import AppPopover from 'components/atoms/AppPopover';
import AppTag from 'components/atoms/AppTag';
import AppText from 'components/atoms/AppText';
import { AppModalProps } from 'components/molecules/AppModalV3';
import { onDeleteForm, onGetForms } from 'redux/actions/Form';
import { FormsAction } from 'shared/constants/AppActions';
import { pageSize } from 'shared/constants/AppConst';
import { FormsPermission } from 'shared/constants/AppPermission';
import { ActionType } from 'shared/constants/AppVariables';
import { addLeadingZeros } from 'utils/FormUtils';
import ObjectHelper from 'utils/ObjectHelper';
import { onDownloadFormAttachment } from 'redux/actions/Files';
import AppTypo from 'components/atoms/AppTypo';

const useForm = (permission: Array<string>) => {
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
  });

  const initialColumns: any = [
    {
      title: 'STT',
      dataIndex: 'index',
      align: 'center',
      width: 50,
    },
    {
      index: '1',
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
      title: <IntlMessages id="common.description" />,
      dataIndex: 'description',
      width: 150,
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
            title={`${record?.usedStatus?.name ?? 'Trống'}`}
            color={`${record?.usedStatus?.color ?? '#000000'}`}
          />
        );
      },
    },
    {
      title: 'Thao tác',
      key: '4',
      width: 80,
      align: 'center',
      fixed: 'right',
      render: (_: any, record: any) => {
        const content = (
          <div style={{ display: 'flex' }}>
            <Menu
              className="popover-menu"
              onClick={(e) => {
                handleAction(e.key, record);
              }}
              onDoubleClick={(e) => {
                e.stopPropagation();
              }}
            >
              {permission?.includes(FormsPermission.VIEW_DETAIL) && (
                <Menu.Item key={FormsAction.VIEW_DETAIL}>
                  <AppControlAction variant="view" />
                  <IntlMessages id="common.viewDetail" />
                </Menu.Item>
              )}

              {permission?.includes(FormsPermission.EDIT) && (
                <Menu.Item
                  key={FormsAction.EDIT}
                  disabled={record?.isSystem === true}
                >
                  <AppControlAction variant="edit" />
                  <IntlMessages id="common.edit" />
                </Menu.Item>
              )}
              <Menu.Item key={FormsAction.DOWNLOAD}>
                <AppControlAction variant="import" />
                <IntlMessages id="common.downloadForm" />
              </Menu.Item>
              {permission?.includes(FormsPermission.DELETE) && (
                <Menu.Item
                  key={FormsAction.DELETE}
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

  useEffect(() => {
    const fetchForms = async () => {
      setLoading(true);
      const isSearchAll = ObjectHelper.isEmpty(searchParams, [
        'page',
        'pageSize',
      ]);
      setIsSearchAll(isSearchAll);
      const res: any = await dispatch(onGetForms(searchParams));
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
      setTotal(res?.total ?? 0);
      setDataSource(dateSource);
      setCurrent(res?.currentPage ?? 1);
      setColumns(initialColumns);
      setLoading(false);
    };
    fetchForms();
  }, [searchParams]);

  const handleAction = async (key: any, record: any) => {
    switch (key) {
      case FormsAction.VIEW_DETAIL: {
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
      case FormsAction.EDIT: {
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
      case FormsAction.DOWNLOAD: {
        setLoading(true);
        const formCode = record?.fileAttachment?.id;
        const res: any = await onDownloadFormAttachment(formCode);
        setLoading(false);
        if (res) {
          const url = window.URL.createObjectURL(new Blob([res.data]));
          const link = document.createElement('a');
          link.href = url;
          link.setAttribute('download', `${record.name}.xlsx`);
          document.body.appendChild(link);
          link.click();
        }
        break;
      }
      case FormsAction.DELETE: {
        // Delete form
        const modalProps: AppModalProps = {
          open: true,
          title: messages['common.submit'] as string,
          children: (
            <AppTypo variant="p-md-reg">
              Bạn có chắc chắn muốn xóa biểu mẫu{' '}
              <strong>{`${record?.code} - ${record?.name} `}</strong>không?
            </AppTypo>
          ),
          okText: messages['common.agree'] as string,
          cancelText: messages['common.cancel'] as string,
          onOk: async () => {
            setModalProps((pre) => ({ ...pre, confirmLoading: true }));
            const formCode = record.code;
            await dispatch(onDeleteForm(formCode));
            setModalProps((pre) => ({
              ...pre,
              confirmLoading: false,
              open: false,
            }));
            handleChangeSearchParams({ ...searchParams });
          },
          onCancel: () => {
            setModalProps((pre) => ({
              ...pre,
              open: false,
            }));
          },
          onClosable: () => {
            setModalProps((pre) => ({
              ...pre,
              open: false,
            }));
          },
        };
        setModalProps(modalProps);

        break;
      }
    }
  };
  // Form Modal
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
    handleAction(FormsAction.VIEW_DETAIL, record);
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

export default useForm;

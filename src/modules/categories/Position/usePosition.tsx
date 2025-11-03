import { Form, Menu, Tooltip } from 'antd';
import { useCallback, useEffect, useState } from 'react';
import { AiOutlineEllipsis } from 'react-icons/ai';
import { useIntl } from 'react-intl';
import { useDispatch } from 'react-redux';

import AppTag from 'components/atoms/AppTag';
import AppControlAction from 'components/atoms/AppControlAction';
import IntlMessages from '@crema/utility/IntlMessages';
import { pageSize } from 'shared/constants/AppConst';
import { addLeadingZeros } from 'utils/FormUtils';
import ObjectHelper from 'utils/ObjectHelper';
import AppTitleLable from 'components/atoms/AppTitleLable';
import { PositionAction } from 'shared/constants/AppActions';
import AppPopover from 'components/atoms/AppPopover';
import AppText from 'components/atoms/AppText';
import { AppModalProps } from 'components/molecules/AppModalV3';
import AppParagraph from 'components/atoms/AppPharagraph';
import PositionViewDetail from 'components/organism/Position/PositionViewDetail';
import PositionAddAndUpdate from 'components/organism/Position/PositionAddAndUpdate';
import {
  onCreatePosition,
  onDeletePosition,
  onGetPositions,
  onUpdatePosition,
} from 'redux/actions/Position';
import useResize from 'hook/useResize';
import useViewportHeight from 'hook/useViewportHeight';

const usePosition = () => {
  const { messages } = useIntl();
  const dispatch = useDispatch();
  const isMobile = useResize(767);
  const viewPort = useViewportHeight();
  // App Modal
  const [form] = Form.useForm();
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
    isDisplayUsedStatus: true,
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
      width: 70,
      dataIndex: 'code',
      render: (_: any, record: any) => {
        return (
          <Tooltip title={record?.code}>
            <AppText ellipsis>{`${record?.code}`}</AppText>
          </Tooltip>
        );
      },
    },
    {
      index: '2',
      title: <IntlMessages id="common.name" />,
      width: 140,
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
      title: <IntlMessages id="common.description" />,
      width: 200,
      dataIndex: 'description',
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
      title: 'Nhóm quyền',
      dataIndex: 'permissionGroup',
      key: 'permissionGroup',
      width: 120,
      render: (text, record) => {
        const roles: Array<any> = record?.roles ?? [];
        return (
          <Tooltip
            style={{
              alignItems: 'center',
              overflow: 'hidden',
            }}
            className="limit-text limit-text-1"
            title={roles
              ?.map((item: any, index: number) => {
                return item?.name;
              })
              .join(', ')}
          >
            {roles?.map((item: any, index: number) => {
              return (
                <AppTag key={index} title={item?.name} color={'#121111'} />
              );
            })}
          </Tooltip>
        );
      },
    },
    {
      title: <IntlMessages id="common.status" />,
      dataIndex: 'status',
      key: 'status',
      width: 120,
      render: (text, record) => {
        console.log('record', record);
        return (
          <AppTag
            title={`${record?.usedStatus?.name ?? 'Trống'}`}
            color={`${record?.usedStatus?.color ?? '000000'}`}
          />
        );
      },
    },
    {
      title: 'Thao tác',
      key: 'action',
      width: 100,
      align: 'center',
      render: (_: any, record: any) => {
        const actionsEnable: Array<string> = record?.actionsEnable || [];
        const content = (
          <div style={{ display: 'flex' }}>
            <Menu
              className="popover-menu"
              onClick={(e) => {
                // e.domEvent.stopPropagation();
                handleAction(e.key, record);
              }}
              onDoubleClick={(e) => e.stopPropagation()}
            >
              <Menu.Item
                key={PositionAction.VIEW_DETAIL}
                disabled={!actionsEnable.includes(PositionAction.VIEW_DETAIL)}
              >
                <AppControlAction variant="view" />
                <IntlMessages id="common.viewDetail" />
              </Menu.Item>
              <Menu.Item
                key={PositionAction.EDIT}
                disabled={!actionsEnable.includes(PositionAction.EDIT)}
              >
                <AppControlAction variant="edit" />
                <IntlMessages id="common.edit" />
              </Menu.Item>
              <Menu.Item
                key={PositionAction.DELETE}
                disabled={!actionsEnable.includes(PositionAction.DELETE)}
              >
                <AppControlAction variant="delete" />
                <IntlMessages id="common.delete" />
              </Menu.Item>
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
    const fetchPositions = async () => {
      setLoading(true);
      const isSearchAll = ObjectHelper.isEmpty(searchParams, [
        'page',
        'pageSize',
      ]);
      setIsSearchAll(isSearchAll);
      const res: any = await dispatch(onGetPositions(searchParams));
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
      setCurrent(res?.currentPage ?? 1);
      setColumns(initialColumns);
      setLoading(false);
    };
    fetchPositions();
  }, [searchParams]);

  const handleAction = async (key: any, record: any) => {
    switch (key) {
      case PositionAction.VIEW_DETAIL: {
        const modalProps: AppModalProps = {
          open: true,
          title: (
            <AppTitleLable
              title={'common.positionInformation'}
              recordTitle={record?.code}
            />
          ),
          children: <PositionViewDetail record={record} />,
          okText: messages['common.close'] as string,
          cancelText: '',
          onOk: () => {
            setModalProps((prev) => ({ ...prev, open: false }));
          },
          onClosable: () => {
            setModalProps((prev) => ({ ...prev, open: false }));
          },
          onCancel: async () => {
            setModalProps((prev) => ({ ...prev, open: false }));
          },
          disabled: false,
          width: 800,
          styles: {
            body: {
              height: isMobile ? `${viewPort - 200}px` : 'auto',
            },
          },
        };
        setModalProps(modalProps);
        break;
      }
      case PositionAction.EDIT: {
        // Edit tags
        const modalProps: AppModalProps = {
          open: true,
          title: (
            <AppTitleLable
              title={'common.updatePosition'}
              recordTitle={record?.code}
            />
          ),
          children: (
            <PositionAddAndUpdate
              form={form}
              record={record}
              handleChangeModalProps={handleChangeModalProps}
            />
          ),
          okText: messages['common.save'] as string,
          cancelText: messages['common.cancel'] as string,
          onCancel: () => {
            setModalProps((prev) => ({ ...prev, open: false }));
          },
          onClosable: () => {
            setModalProps((prev) => ({ ...prev, open: false }));
          },
          onOk: async () => {
            handleChangeModalProps({ confirmLoading: true });
            const { name, description, roles = [] } = form.getFieldsValue();
            const code = record?.code;
            const reqParams = {
              code,
              name,
              description,
              roles: roles?.map((roleCode: string) => ({ code: roleCode })),
            };
            const res: any = await onUpdatePosition(reqParams);
            if (res) {
              form.resetFields();
              handleChangeSearchParams({ ...searchParams });
            }
            handleChangeModalProps({
              confirmLoading: false,
              open: res ? false : true,
            });
          },
          disabled: false,
          width: 800,
          styles: {
            body: {
              height: isMobile ? `${viewPort - 200}px` : 'auto',
              minHeight: !isMobile && '360px',
            },
          },
        };
        setModalProps(modalProps);
        break;
      }
      case PositionAction.DELETE: {
        // Delete tags
        const modalProps: AppModalProps = {
          open: true,
          title: messages['common.submit'] as string,
          children: (
            <AppParagraph>
              Bạn có chắc chắn muốn xóa chức danh{' '}
              <strong>{`${record?.code} - ${record?.name} `}</strong>không?
            </AppParagraph>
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
            await onDeletePosition(record?.code);
            handleChangeModalProps({ confirmLoading: false, open: false });
            handleChangeSearchParams({ ...searchParams });
          },
          disabled: false,
          width: 480,
        };
        setModalProps(modalProps);
        break;
      }
    }
  };

  const handleAddPosition = () => {
    const modalProps: AppModalProps = {
      open: true,
      title: messages['common.addPosition'] as string,
      children: (
        <PositionAddAndUpdate
          form={form}
          record={null}
          handleChangeModalProps={handleChangeModalProps}
        />
      ),
      okText: messages['common.save'] as string,
      cancelText: messages['common.cancel'] as string,
      onCancel: () => {
        setModalProps((prev) => ({ ...prev, open: false }));
        form.resetFields();
      },
      onClosable: () => {
        setModalProps((prev) => ({ ...prev, open: false }));
        form.resetFields();
      },
      onOk: async () => {
        handleChangeModalProps({ confirmLoading: true });
        const { name, description, roles = [] } = form.getFieldsValue();
        const reqParams = {
          name,
          description,
          roles: roles?.map((roleCode: string) => ({ code: roleCode })),
        };
        const res: any = await onCreatePosition(reqParams);
        if (res) {
          form.resetFields();
          handleChangeSearchParams({ ...searchParams });
        }
        handleChangeModalProps({
          confirmLoading: false,
          open: res ? false : true,
        });
      },
      disabled: true,
      width: 720,
      styles: {
        body: {
          height: isMobile ? `${viewPort - 200}px` : 'auto',
          minHeight: !isMobile && '360px',
        },
      },
    };
    setModalProps(modalProps);
  };

  const handleChangeSearchParams = (params: any) => {
    setSearchParams({
      ...searchParams,
      ...params,
    });
  };

  const handleChangeModalProps = useCallback((props: AppModalProps) => {
    setModalProps((prev) => ({ ...prev, ...props }));
  }, []);

  const handleDoubleClickRow = (record: any) => {
    handleAction(PositionAction.VIEW_DETAIL, record);
  };
  return {
    isSearchAll,
    total,
    loading,
    columns,
    dataSource,
    current,
    setCurrent,
    handleAddPosition,
    handleChangeSearchParams,

    modalProps,
    handleDoubleClickRow,
  };
};

export default usePosition;

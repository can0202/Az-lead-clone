import { Form, Menu, Tooltip } from 'antd';
import { useCallback, useEffect, useState } from 'react';
import { AiOutlineEllipsis } from 'react-icons/ai';
import { useIntl } from 'react-intl';
import { useDispatch } from 'react-redux';

import TagsAddAndUpdate from 'components/organism/Tags/TagsAddAndUpdate';
import AppTag from 'components/atoms/AppTag';
import AppControlAction from 'components/atoms/AppControlAction';
import IntlMessages from '@crema/utility/IntlMessages';
import {
  onCreateTags,
  onDeleteTags,
  onGetTags,
  onUpdateTags,
} from 'redux/actions/Tag';
import { pageSize } from 'shared/constants/AppConst';
import { addLeadingZeros } from 'utils/FormUtils';
import ObjectHelper from 'utils/ObjectHelper';
import AppTitleLable from 'components/atoms/AppTitleLable';
import { TagsPermission } from 'shared/constants/AppPermission';
import { TagsAction } from 'shared/constants/AppActions';
import AppPopover from 'components/atoms/AppPopover';
import AppText from 'components/atoms/AppText';
import { AppModalProps } from 'components/molecules/AppModalV3';
import AppParagraph from 'components/atoms/AppPharagraph';
import useResize from 'hook/useResize';
import useViewportHeight from 'hook/useViewportHeight';

import { TAGS_USED_STATUS } from './types';
import TagsViewDetail from '../../../components/organism/Tags/TagsViewDetail';

const useTags = (permission: Array<string>) => {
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
    status: '',
  });

  const featureArr: Array<string> = [
    TagsPermission.VIEW_DETAIL,
    TagsPermission.EDIT,
    TagsPermission.DELETE,
  ];

  const showAction = permission?.some((i) => featureArr.includes(i));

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
            <AppText ellipsis>{record?.code ?? '-'}</AppText>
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
      title: <IntlMessages id="common.status" />,
      dataIndex: 'status',
      key: 'status',
      width: 120,
      render: (text, record) => {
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
        const usedStatus: TAGS_USED_STATUS = record?.usedStatus?.code;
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
              {permission?.includes(TagsPermission.VIEW_DETAIL) && (
                <Menu.Item key={TagsAction.VIEW_DETAIL}>
                  <AppControlAction variant="view" />
                  <IntlMessages id="common.viewDetail" />
                </Menu.Item>
              )}
              {permission?.includes(TagsPermission.EDIT) && (
                <Menu.Item
                  key={TagsAction.EDIT}
                  disabled={usedStatus == TAGS_USED_STATUS.IN_USED}
                >
                  <AppControlAction variant="edit" />
                  <IntlMessages id="common.edit" />
                </Menu.Item>
              )}
              {permission?.includes(TagsPermission.DELETE) && (
                <Menu.Item
                  key={TagsAction.DELETE}
                  disabled={usedStatus == TAGS_USED_STATUS.IN_USED}
                >
                  <AppControlAction variant="delete" />
                  <IntlMessages id="common.delete" />
                </Menu.Item>
              )}
            </Menu>
          </div>
        );
        return (
          showAction && (
            <AppPopover content={content} placement="bottom">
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
    const fetchTags = async () => {
      setLoading(true);
      const isSearchAll = ObjectHelper.isEmpty(searchParams, [
        'page',
        'pageSize',
      ]);
      setIsSearchAll(isSearchAll);
      const res: any = await dispatch(onGetTags(searchParams));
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
    fetchTags();
  }, [searchParams]);

  const handleAction = async (key: any, record: any) => {
    switch (key) {
      case TagsAction.VIEW_DETAIL: {
        // view details tags
        if (!permission?.includes(TagsPermission.VIEW_DETAIL)) {
          return;
        }
        const modalProps: AppModalProps = {
          open: true,
          title: (
            <AppTitleLable
              title={'common.viewDetailTags'}
              recordTitle={record?.code}
            />
          ),
          children: <TagsViewDetail record={record} />,
          okText: messages['common.close'] as string,
          cancelText: '',
          onOk: () => {
            handleChangeModalProps({ open: false });
          },
          onClosable: () => {
            handleChangeModalProps({ open: false });
          },
          onCancel: async () => {
            handleChangeModalProps({ open: false });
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
      case TagsAction.EDIT: {
        // Edit tags
        const modalProps: AppModalProps = {
          open: true,
          title: (
            <AppTitleLable
              title={'common.editTags'}
              recordTitle={record?.code}
            />
          ),
          children: (
            <TagsAddAndUpdate
              form={form}
              record={record}
              handleChangeModalProps={handleChangeModalProps}
            />
          ),
          okText: messages['common.save'] as string,
          cancelText: messages['common.cancel'] as string,
          onCancel: () => {
            handleChangeModalProps({ open: false });
          },
          onClosable: () => {
            handleChangeModalProps({ open: false });
          },
          onOk: async () => {
            handleChangeModalProps({ confirmLoading: true });
            const { name, description, color } = form.getFieldsValue();
            const code = record?.code;
            const reqParams = {
              code,
              name,
              description,
              color,
            };
            const res: any = await dispatch(onUpdateTags(reqParams));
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
            },
          },
        };
        setModalProps(modalProps);
        break;
      }
      case TagsAction.DELETE: {
        // Delete tags
        const modalProps: AppModalProps = {
          open: true,
          title: messages['common.submit'] as string,
          children: (
            <AppParagraph>
              Bạn có chắc chắn muốn xóa nhãn khách hàng{' '}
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
            await dispatch(onDeleteTags(record?.code));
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

  const handleOpenTagModal = () => {
    // Add tags
    const modalProps: AppModalProps = {
      open: true,
      title: messages['common.addTags'] as string,
      children: (
        <TagsAddAndUpdate
          form={form}
          record={null}
          handleChangeModalProps={handleChangeModalProps}
        />
      ),
      okText: messages['common.save'] as string,
      cancelText: messages['common.cancel'] as string,
      onCancel: () => {
        form.resetFields();
        handleChangeModalProps({ open: false });
      },
      onClosable: () => {
        form.resetFields();
        handleChangeModalProps({ open: false });
      },
      onOk: async () => {
        handleChangeModalProps({ confirmLoading: true });
        const { name, description, color } = form.getFieldsValue();
        const reqParams = {
          name,
          description,
          color,
        };
        const res: any = await dispatch(onCreateTags(reqParams));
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
    handleAction(TagsAction.VIEW_DETAIL, record);
  };
  return {
    isSearchAll,
    total,
    loading,
    columns,
    dataSource,
    current,
    setCurrent,
    handleOpenTagModal,
    handleChangeSearchParams,

    modalProps,
    handleDoubleClickRow,
  };
};

export default useTags;

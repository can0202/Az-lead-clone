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
import {
  onCreateJobType,
  onDeleteJobType,
  onGetJobTypes,
  onUpdateJobType,
} from 'redux/actions/JobType';
import JobTypesAddAndUpdate from 'components/organism/JobTypes/JobTypeAddAndUpdate';
import JobTypeViewDetail from 'components/organism/JobTypes/JobTypeViewDetail';
import AppTitleLable from 'components/atoms/AppTitleLable';
import { JobTypesPermission } from 'shared/constants/AppPermission';
import AppPopover from 'components/atoms/AppPopover';
import { JobTypesAction } from 'shared/constants/AppActions';
import AppText from 'components/atoms/AppText';
import { AppModalProps } from 'components/molecules/AppModalV3';
import ObjectHelper from 'utils/ObjectHelper';
import AppTypo from 'components/atoms/AppTypo';
import useResize from 'hook/useResize';
import useViewportHeight from 'hook/useViewportHeight';

const featureArr: Array<string> = [
  JobTypesPermission.VIEW_DETAIL,
  JobTypesPermission.EDIT,
  JobTypesPermission.DELETE,
];

const useJobTypes = (permission: Array<string>) => {
  const { messages } = useIntl();
  const dispatch = useDispatch();
  const isMobile = useResize(767);
  const viewPort = useViewportHeight();
  // App Modal
  const [form] = Form.useForm();
  const [searchWithDefaultValues, setSearchWithDefaultValues] = useState(false);
  const [modalProps, setModalProps] = useState<AppModalProps>();

  const [total, setTotal] = useState(0);
  const [current, setCurrent] = useState(1);
  const [dataSource, setDataSource] = useState<Array<any> | undefined>(
    undefined,
  );
  const [loading, setLoading] = useState(false);
  const [searchParams, setSearchParams] = useState({
    page: 1,
    pageSize: pageSize.DEFAULT,
    searchText: '',
    status: '',
  });

  const initialColumns: any = [
    {
      title: 'STT',
      dataIndex: 'index',
      width: 50,
      align: 'center',
    },
    {
      index: 'code',
      title: <IntlMessages id="common.code" />,
      width: 60,
      align: 'center',
      key: 'code',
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
      width: 140,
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
            color={`${record?.usedStatus?.color ?? '#000000'}`}
          />
        );
      },
      align: 'center',
    },
    {
      title: 'Thao tác',
      key: 'action',
      width: 100,
      align: 'center',
      render: (_: any, record: any) => {
        const usedStatus = record?.usedStatus?.code;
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
              {permission?.includes(JobTypesPermission.VIEW_DETAIL) && (
                <Menu.Item key={JobTypesAction.VIEW_DETAIL}>
                  <AppControlAction variant="view" />
                  <IntlMessages id="common.viewDetail" />
                </Menu.Item>
              )}
              {permission?.includes(JobTypesPermission.EDIT) && (
                <Menu.Item
                  key={JobTypesAction.EDIT}
                  disabled={usedStatus === '2'} // Cập nhật 20/02/2025. Fix bug yêu cầu disabled khi đã sử dụng
                >
                  <AppControlAction variant="edit" />
                  <IntlMessages id="common.edit" />
                </Menu.Item>
              )}
              {permission?.includes(JobTypesPermission.DELETE) && (
                <Menu.Item
                  key={JobTypesAction.DELETE}
                  disabled={usedStatus === '2'} // Disabled đã sử dụng
                >
                  <AppControlAction variant="delete" />
                  <IntlMessages id="common.delete" />
                </Menu.Item>
              )}
            </Menu>
          </div>
        );
        const showAction = permission?.some((i) => featureArr.includes(i));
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
    const fetchJobTypes = async () => {
      setLoading(true);
      const res: any = await dispatch(onGetJobTypes(searchParams));
      const searchWithDefaultValues = ObjectHelper.isEmpty(searchParams, [
        'page',
        'pageSize',
      ]);
      setSearchWithDefaultValues(searchWithDefaultValues);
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
      setCurrent(current);
      setTotal(res?.total ?? 0);
      setDataSource(dataSource);
      setColumns(initialColumns);
      setLoading(false);
    };
    fetchJobTypes();
  }, [searchParams]);

  const handleAction = async (key: any, record: any) => {
    switch (key) {
      case JobTypesAction.VIEW_DETAIL: {
        // Nếu không có quyền thì không được xem tiết
        if (!permission?.includes(JobTypesPermission.VIEW_DETAIL)) {
          return;
        }
        // view details tags
        const modalProps: AppModalProps = {
          open: true,
          title: (
            <AppTitleLable
              title={'common.viewDetailJobType'}
              recordTitle={record?.code}
            />
          ),
          children: <JobTypeViewDetail record={record} />,
          okText: messages['common.close'] as string,
          cancelText: '',
          onCancel: () => {
            handleChangeModalProps({ open: false });
          },
          onClosable: () => {
            handleChangeModalProps({ open: false });
          },
          onOk: async () => {
            handleChangeModalProps({ open: false });
          },
          width: 720,
          disabled: false,
          styles: {
            body: {
              height: isMobile ? `${viewPort - 200}px` : 'auto',
            },
          },
        };
        setModalProps(modalProps);
        break;
      }
      case JobTypesAction.EDIT: {
        // Edit job type
        const modalProps: AppModalProps = {
          open: true,
          title: (
            <AppTitleLable
              title={'common.editJobType'}
              recordTitle={record?.code}
            />
          ),
          children: (
            <JobTypesAddAndUpdate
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
            const { name, description } = form.getFieldsValue();
            const code = record?.code;
            const reqParams = {
              code,
              name,
              description,
            };
            const res: any = await dispatch(onUpdateJobType(reqParams));
            if (res) {
              handleChangeSearchParams({ ...searchParams });
            }
            handleChangeModalProps({ confirmLoading: false, open: !res });
          },
          width: 720,
          disabled: false,
          styles: {
            body: {
              height: isMobile ? `${viewPort - 200}px` : 'auto',
            },
          },
        };
        setModalProps(modalProps);
        break;
      }
      case JobTypesAction.DELETE: {
        // Delete Job Type
        const modalProps: AppModalProps = {
          open: true,
          title: messages['common.submit'] as string,
          children: (
            <AppTypo variant="p-md-reg">
              {' '}
              Bạn có chắc chắn muốn xóa loại công việc{' '}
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
            await dispatch(onDeleteJobType(record?.code));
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

  const handleAddJobType = () => {
    // Add Job Type
    const modalProps: AppModalProps = {
      open: true,
      title: messages['common.addJobType'] as string,
      children: (
        <JobTypesAddAndUpdate
          form={form}
          record={null}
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
        const { name, description } = form.getFieldsValue();
        const reqParams = {
          name,
          description,
        };
        const res: any = await dispatch(onCreateJobType(reqParams));
        if (res) {
          handleChangeSearchParams({ ...searchParams, page: 1 });
        }
        handleChangeModalProps({ confirmLoading: false, open: !res });
      },
      width: 800,
      disabled: true,
      styles: {
        body: {
          height: isMobile ? `${viewPort - 200}px` : 'auto',
        },
      },
    };
    setModalProps(modalProps);
  };

  const handleChangeSearchParams = useCallback((params: any) => {
    setSearchParams({
      ...searchParams,
      ...params,
    });
  }, []);

  const handleChangeModalProps = useCallback((props: AppModalProps) => {
    setModalProps((pre) => ({ ...pre, ...props }));
  }, []);

  const handleDoubleClickRow = (record: any) => {
    handleAction(JobTypesAction.VIEW_DETAIL, record);
  };
  return {
    searchWithDefaultValues,
    modalProps,
    total,
    loading,
    columns,
    dataSource,
    current,
    setCurrent,
    handleAddJobType,
    handleChangeSearchParams,
    handleDoubleClickRow,
  };
};

export default useJobTypes;

import { Menu, Tooltip } from 'antd';
import { useEffect, useState } from 'react';
import { useDispatch } from 'react-redux';
import { AiOutlineEllipsis } from 'react-icons/ai';

import IntlMessages from '@crema/utility/IntlMessages';
import AppTag from 'components/atoms/AppTag';
import { pageSize } from 'shared/constants/AppConst';
import { addLeadingZeros } from 'utils/FormUtils';
import ObjectHelper from 'utils/ObjectHelper';
import AppTitleLable from 'components/atoms/AppTitleLable';
import { onGetEmployees } from 'redux/actions/Employees';
import AppControlAction from 'components/atoms/AppControlAction';
import AppPopover from 'components/atoms/AppPopover';
import AppText from 'components/atoms/AppText';
import EmployeeViewDetail from 'components/organism/Employee/EmployeeViewDetail';
import { EmployeeStatus } from 'shared/constants/AppStatus';
import { LeftDepartment } from 'types/models/Employee';
import { AppModalProps } from 'components/molecules/AppModalV3';
import { onDeleteEmployeeFromDepartment } from 'redux/actions/Departments';
import useResize from 'hook/useResize';
import useViewportHeight from 'hook/useViewportHeight';

const useFunc = (
  isRefreshChild: boolean,
  setIsRefreshChild: (boolean) => void,
  departmentRecord: any,
) => {
  const dispatch = useDispatch();
  const isMobile = useResize(767);
  const viewPort = useViewportHeight();
  const [total, setTotal] = useState(0);
  const [isLoading, setIsLoading] = useState(false);
  const [currentPage, setCurrentPage] = useState(1);
  const [dataSource, setDataSource] = useState<Array<any> | undefined>(
    undefined,
  );
  const [isSearchAll, setIsSearchAll] = useState(true);
  const [searchParams, setSearchParams] = useState<{
    page?: number;
    pageSize?: number;
    searchText?: string;
    departments?: string[];
    status?: EmployeeStatus[];
    leftDepartment?: number;
    isDepartment?: boolean;
  }>({
    page: 1,
    pageSize: pageSize.DEFAULT,
    searchText: '',
    departments: [],
    status: [],
    leftDepartment: LeftDepartment.STILL_WORK,
    isDepartment: true,
  });
  const [open, setOpen] = useState(false);
  const [modalProps, setModalProps] = useState<AppModalProps>();

  useEffect(() => {
    if (departmentRecord) {
      const departmentCode = departmentRecord?.code;
      setSearchParams((pre) => ({
        ...pre,
        page: 1,
        pageSize: pageSize.DEFAULT,
        searchText: '',
        departments: departmentCode ? [departmentCode] : [],
        status: [],
        leftDepartment: LeftDepartment.STILL_WORK,
        isDepartment: true,
      }));
    }
  }, [departmentRecord]);

  const initialColumns: any = [
    {
      title: 'STT',
      dataIndex: 'index',
      width: 50,
      align: 'center',
    },
    {
      title: <IntlMessages id="common.code" />,
      width: 60,
      dataIndex: 'code',
      key: 'code',
      render: (_: any, record: any) => {
        return (
          <div style={{ width: 'fit-content' }}>
            <Tooltip title={record?.code}>
              <AppText ellipsis>{record?.code}</AppText>
            </Tooltip>
          </div>
        );
      },
    },
    {
      title: <IntlMessages id="common.fullName" />,
      width: 200,
      dataIndex: 'name',
      key: 'name',
      ellipsis: {
        showTitle: false,
      },
      render: (_: any, record: any) => {
        return (
          <div style={{ width: 'fit-content' }}>
            <Tooltip title={record?.name}>
              <div className="ellipsis-text">{record?.name}</div>
            </Tooltip>
          </div>
        );
      },
    },
    {
      title: <IntlMessages id="common.position" />,
      width: 200,
      dataIndex: 'workSpaces',
      key: 'workSpaces',
      ellipsis: {
        showTitle: false,
      },
      render: (_: any, record: any) => {
        return (
          <div style={{ width: 'fit-content' }}>
            <Tooltip
              title={record?.workSpaces
                ?.map((item: any) => item?.position?.name)
                .join(', ')}
            >
              <div className="ellipsis-text">
                {record?.workSpaces
                  ?.map((item: any) => item?.position?.name)
                  .join(', ')}
              </div>
            </Tooltip>
          </div>
        );
      },
    },
    {
      title: <IntlMessages id="common.status" />,
      dataIndex: 'status',
      key: 'status',
      width: 100,
      ellipsis: {
        showTitle: false,
      },
      render: (text, record) => {
        return (
          <AppTag
            title={record?.status?.name}
            color={`${record?.status?.color}`}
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
        const content = (
          <div style={{ display: 'flex' }}>
            <Menu
              className="popover-menu"
              onClick={(e) => {
                e.domEvent.stopPropagation();
                handleAction(e.key, record);
              }}
            >
              <Menu.Item key={1}>
                <AppControlAction variant="view" />
                <IntlMessages id="common.viewDetail" />
              </Menu.Item>
              <Menu.Item key={2}>
                <AppControlAction variant="delete" />
                <IntlMessages id="common.delete" />
              </Menu.Item>
            </Menu>
          </div>
        );
        return (
          <AppPopover content={content} placement="topLeft">
            <AiOutlineEllipsis
              onClick={(e) => e.stopPropagation()}
              style={{ cursor: 'pointer', fontSize: '22px' }}
            />
          </AppPopover>
        );
      },
    },
  ];
  const [columns, setColumns] = useState(initialColumns);

  useEffect(() => {
    const fetchInventories = async () => {
      if (!searchParams?.departments?.length) {
        return;
      }
      setIsLoading(true);
      const isSearchAll = ObjectHelper.isEmpty(searchParams, [
        'departments',
        'page',
        'pageSize',
        'leftDepartment',
        'isDepartment',
      ]);
      setIsSearchAll(isSearchAll);
      const res: any = await dispatch(onGetEmployees(searchParams));
      const elements: Array<any> = res?.elements || [];
      const dataSource: any = [];
      const current = res?.currentPage ?? 1;
      elements.forEach((item: any, index: number) => {
        const page = (current - 1) * pageSize.DEFAULT + index + 1;
        dataSource.push({
          ...item,
          index: addLeadingZeros(
            page,
            page.toString().length + (1 - page.toString().length),
          ),
          id: item?.id,
          code: item?.code,
          key: item?.code ? item?.code : index,
        });
      });
      setDataSource(dataSource);
      setTotal(res?.total || 0);
      setIsLoading(false);
      setCurrentPage(res?.currentPage || 1);
      setColumns(initialColumns);
      setIsRefreshChild(false);
    };
    fetchInventories();
  }, [searchParams, isRefreshChild]);

  const handleAction = (key: string, record: any) => {
    switch (key) {
      case '1': {
        setModalProps({
          open: true,
          title: (
            <AppTitleLable
              title={'common.employeeInfor'}
              recordTitle={record?.code}
            />
          ),
          children: <EmployeeViewDetail record={record} />,
          okText: <IntlMessages id="common.close" />,
          cancelText: '',
          onOk: () => {
            handleChangeModalProps({ open: false });
          },
          onCancel: () => {
            handleChangeModalProps({ open: false });
          },
          onClosable: () => {
            handleChangeModalProps({ open: false });
          },
          width: 1200,
          styles: {
            body: {
              height: isMobile ? `${viewPort - 150}px` : 'auto',
              overflow: 'hidden',
            },
          },
        });
        setOpen(true);
        break;
      }
      case '2': {
        setModalProps({
          open: true,
          title: (
            <AppText>
              <IntlMessages id="common.submit" />
            </AppText>
          ),
          children: (
            <AppText>
              {` Bạn có chắc chắn muốn xóa nhân sự`}{' '}
              <strong>{`${record?.code} - ${record?.name}`}</strong> ra khỏi
              phòng ban{' '}
              <strong>{`${departmentRecord?.code} - ${departmentRecord?.name}`}</strong>{' '}
              {`không?`}
            </AppText>
          ),
          okText: <IntlMessages id="common.save" />,
          cancelText: <IntlMessages id="common.cancel" />,
          onOk: async () => {
            handleChangeModalProps({ confirmLoading: true });
            const payload = {
              departmentCode: departmentRecord?.code,
              employeeCode: record?.code,
            };
            await dispatch(onDeleteEmployeeFromDepartment(payload));
            handleChangeModalProps({ open: false, confirmLoading: false });
            setSearchParams((pre) => ({ ...pre, page: 1 }));
          },
          onCancel: () => {
            handleChangeModalProps({ open: false });
          },
          onClosable: () => {
            handleChangeModalProps({ open: false });
          },
        });
        setOpen(true);
        break;
      }
      default: {
        break;
      }
    }
  };

  const handleChangeSearchParam = (values: any) => {
    setSearchParams({
      ...searchParams,
      ...values,
    });
  };

  const handleChangeModalProps = (props: AppModalProps) => {
    setModalProps((prev) => ({ ...prev, ...props }));
  };

  const handleDoubleClickRow = (record: any) => {
    handleAction('1', record);
  };
  return {
    isSearchAll,
    total,
    columns,
    isLoading,
    dataSource,
    handleChangeSearchParam,
    currentPage,
    setCurrentPage,
    open,
    setOpen,
    modalProps,
    handleDoubleClickRow,
  };
};
export default useFunc;

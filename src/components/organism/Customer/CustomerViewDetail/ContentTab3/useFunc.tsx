import { Menu, message, Popover, Tooltip } from 'antd';
import { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { AiOutlineEllipsis } from 'react-icons/ai';
import { AppState } from '@auth0/auth0-react';

import { pageSize } from 'shared/constants/AppConst';
import { addLeadingZeros } from 'utils/FormUtils';
import ObjectHelper from 'utils/ObjectHelper';
import IntlMessages from '@crema/utility/IntlMessages';
import AppProgressPercent from 'components/atoms/AppProgressPercent';
import AppTag from 'components/atoms/AppTag';
import AppControlAction from 'components/atoms/AppControlAction';
import { onCheckTaskAccess, onGetTasks } from 'redux/actions/Task';
import { getDateTimeString } from 'utils/DateHelper';
import AppParagraph from 'components/atoms/AppPharagraph';
import AvatarGroupDisplay from 'components/molecules/AvatarGroupDisplay';
import AppText from 'components/atoms/AppText';
import AppPopover from 'components/atoms/AppPopover';
import { APP_MESSAGE } from 'shared/constants/AppMessage';
import { TaskPermission } from 'shared/constants/AppPermission';
import { TaskAction } from 'shared/constants/AppVariables';

const useFunc = (record: any, activeValue: string) => {
  const dispatch = useDispatch();
  const { menuPermissions } = useSelector<AppState, AppState['auth']>(
    ({ auth }) => auth,
  );
  const taskPermission: Array<string> = menuPermissions
    ? menuPermissions['tasks']
    : [];
  const { currentUser } = useSelector<AppState, AppState['auth']>(
    ({ auth }) => auth,
  );
  const [info, setInfo] = useState<any>(null);
  const [loading, setLoading] = useState(false);
  const [total, setTotal] = useState(0);
  const [currentPage, setCurrentPage] = useState(1);
  const [dataSource, setDataSource] = useState<Array<any> | undefined>(
    undefined,
  );
  const [isSearchAll, setIsSearchAll] = useState(true);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [task, setTask] = useState<any>(null);
  const [searchWithDefaultValues, setSearchWithDefaultValues] = useState(true);

  const [searchParams, setSearchParams] = useState<{
    page: number;
    pageSize: number;
    employeeCode: string;
    types: string[];
    fromDate: string;
    toDate: string;
    sortType: number;
  }>({
    page: 1,
    pageSize: pageSize.DEFAULT,
    employeeCode: '',
    types: [],
    fromDate: '',
    toDate: '',
    sortType: 1,
  });
  const initialColumns: any = [
    {
      title: 'STT',
      dataIndex: 'index',
      width: 60,
      align: 'center',
      render: (text, record) => {
        const index = record?.index;
        const page = (currentPage - 1) * pageSize.DEFAULT + index + 1;
        return (
          <AppText ellipsis>
            {addLeadingZeros(
              page,
              page.toString().length + (1 - page.toString().length),
            )}
          </AppText>
        );
      },
    },
    {
      title: 'Mã',
      width: 60,
      dataIndex: 'code',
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
      title: 'Tên',
      dataIndex: 'name',
      key: 'name',
      width: 160,
      render: (_: any, record: any) => {
        return (
          <Tooltip title={record?.name ?? ''}>
            <AppText ellipsis>{record?.name ?? ''}</AppText>
          </Tooltip>
        );
      },
    },
    {
      title: 'Trạng thái',
      dataIndex: 'status',
      width: 120,
      render: (_: any, record: any) => {
        return (
          <AppTag
            title={record?.workflowStatus?.name ?? 'Trống'}
            color={`${record?.workflowStatus?.color ?? 'bdbdbd'}`}
          />
        );
      },
    },
    {
      title: <IntlMessages id="common.startDate" />,
      dataIndex: 'startDate',
      key: 'startDate',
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
      key: '4',
      width: 150,
      render: (_: any, record: any) => {
        return (
          <Tooltip title={record?.endDate ?? ''}>
            <AppText ellipsis>{getDateTimeString(record?.endDate)}</AppText>
          </Tooltip>
        );
      },
    },
    {
      key: 'progress',
      title: <IntlMessages id="common.progress" />,
      dataIndex: 'progress',
      ellipsis: {
        showTitle: false,
      },
      width: 80,
      render: (_: any, record: any) => {
        return (
          <Tooltip title={`${record?.progress ?? 0}%`}>
            <AppParagraph ellipsis>
              <AppProgressPercent percent={record?.progress ?? 0} />
            </AppParagraph>
          </Tooltip>
        );
      },
    },
    {
      title: 'Người thực hiện',
      dataIndex: 'assignees',
      key: 'assignees',
      width: 160,
      render: (_: any, record: any) => {
        const assignees: Array<any> = record?.assignees || [];
        return (
          <AvatarGroupDisplay items={assignees} maxCount={3} justify="start" />
        );
      },
    },
    {
      title: 'Thao tác',
      key: 'action',
      width: 100,
      fixed: 'right',
      render: (_: any, record: any) => {
        // Do chỉ có 1 action nên nếu không có quyền thì ẩn luôn
        if (!taskPermission?.includes(TaskPermission.VIEW_DETAIL)) return;
        const content = (
          <div style={{ display: 'flex' }}>
            <Menu
              className="popover-menu"
              onClick={(e) => {
                e.domEvent.stopPropagation();
                handleAction(record);
              }}
            >
              {taskPermission?.includes(TaskPermission.VIEW_DETAIL) && (
                <Menu.Item key={TaskAction.VIEW_DETAIL}>
                  <AppControlAction variant="view" />
                  <IntlMessages id="common.viewDetail" />
                </Menu.Item>
              )}
            </Menu>
          </div>
        );
        return (
          <AppPopover content={content} placement="topLeft" zIndex={99}>
            <AiOutlineEllipsis
              onClick={(e) => e.stopPropagation()}
              style={{ cursor: 'pointer', fontSize: '22px' }}
            />
          </AppPopover>
        );
      },
      align: 'center',
    },
  ];
  const [columns, setColumns] = useState<any>(initialColumns);

  useEffect(() => {
    if (activeValue === '3') {
      const fetchEmployeeLogs = async () => {
        setLoading(true);
        const isSearchAll = ObjectHelper.isEmpty(searchParams, [
          'page',
          'pageSize',
          'types',
        ]);
        setIsSearchAll(isSearchAll);
        const customerCode = record?.code;
        const newSearchParams = {
          ...searchParams,
          customers: customerCode,
        };
        const res: any = await dispatch(onGetTasks(newSearchParams));
        const dataSource: Array<any> = [];
        const elements: Array<any> = res?.elements || [];
        elements.map((item: any, index: number) => {
          dataSource.push({
            ...item,
            index: index,
            id: item.code,
            key: item?.code ? item?.code : index,
            code: item?.code ? item?.code : index,
          });
        });
        setTotal(res?.total ?? 0);
        setCurrentPage(res?.currentPage ?? 1);
        setDataSource(dataSource);
        setColumns(initialColumns);
        setLoading(false);
      };
      fetchEmployeeLogs();
    }
  }, [searchParams, activeValue]);

  // Handle Sales Program Modal
  const [isOpenConfirmTransaction, setIsOpenConfirmTransaction] =
    useState(false);

  const handleChangeSearchParams = (values: any) => {
    const newSearchParams = {
      ...searchParams,
      ...values,
    };
    const searchWithDefaultValues = ObjectHelper.isEmpty(newSearchParams, [
      'page',
      'pageSize',
      'sortType',
    ]);
    setSearchWithDefaultValues(searchWithDefaultValues);
    setSearchParams(newSearchParams);
  };

  const handleAction = async (record: any) => {
    const shopCode = currentUser?.currentLoginShop?.id;
    const res: any = await dispatch(
      onCheckTaskAccess(record.code, null, shopCode),
    );
    if (res?.code == '200') {
      setTask(record);
      setDrawerOpen(true);
    } else {
      message.error(res?.message || APP_MESSAGE.NO_ACCESS);
    }
  };

  return {
    task,
    isSearchAll,
    total,
    columns,
    loading,
    dataSource,
    currentPage,
    setCurrentPage,

    info,
    setInfo,
    isOpenConfirmTransaction,
    setIsOpenConfirmTransaction,
    handleChangeSearchParams,

    drawerOpen,
    setDrawerOpen,

    handleAction,
    searchWithDefaultValues,
  };
};

export default useFunc;

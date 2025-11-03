import { Menu, message, Popover, Tooltip } from 'antd';
import { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { AiOutlineEllipsis } from 'react-icons/ai';
import { AppState } from '@auth0/auth0-react';

import { pageSize } from 'shared/constants/AppConst';
import { addLeadingZeros } from 'utils/FormUtils';
import IntlMessages from '@crema/utility/IntlMessages';
import AppProgressPercent from 'components/atoms/AppProgressPercent';
import AppTag from 'components/atoms/AppTag';
import AppControlAction from 'components/atoms/AppControlAction';
import { onGetTasks } from 'redux/actions/Task';
import { getDateTimeString } from 'utils/DateHelper';
import AppParagraph from 'components/atoms/AppPharagraph';
import AvatarGroupDisplay from 'components/molecules/AvatarGroupDisplay';
import AppPopover from 'components/atoms/AppPopover';
import AppText from 'components/atoms/AppText';
import { TaskPermission } from 'shared/constants/AppPermission';
import { ActionType } from 'shared/constants/AppVariables';
import { APP_MESSAGE } from 'shared/constants/AppMessage';
import ObjectHelper from 'utils/ObjectHelper';

const useFunc = (record: any, activeValue: string) => {
  const dispatch = useDispatch();
  const { menuPermissions } = useSelector<AppState, AppState['auth']>(
    ({ auth }) => auth,
  );
  const taskPermission: Array<string> = menuPermissions
    ? menuPermissions['tasks']
    : [];
  const [emptyParams, setEmptyParams] = useState(true);
  const [loading, setLoading] = useState(false);
  const [total, setTotal] = useState(0);
  const [currentPage, setCurrentPage] = useState(1);
  const [dataSource, setDataSource] = useState<Array<any> | undefined>(
    undefined,
  );
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [taskRecord, setTaskRecord] = useState<any>(null);
  const [searchWithDefaultValues, setSearchWithDefaultValues] = useState(true);

  const [searchParams, setSearchParams] = useState<{
    page: number;
    pageSize: number;
    inventories: string[];
    types: string[];
    fromDate: string;
    toDate: string;
    sortType: number;
  }>({
    page: 1,
    pageSize: pageSize.DEFAULT,
    inventories: [],
    types: [],
    fromDate: '',
    toDate: '',
    sortType: 1,
  });

  const initialColumns: any = [
    {
      title: 'STT',
      dataIndex: 'index',
      width: 50,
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
      title: <IntlMessages id="common.code" />,
      width: 50,
      dataIndex: 'code',
      key: 'code',
      render: (_: any, record: any) => {
        return (
          <Tooltip title={record?.code}>
            <AppParagraph ellipsis>{record?.code ?? ''}</AppParagraph>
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
            <AppParagraph ellipsis>{record?.name ?? ''}</AppParagraph>
          </Tooltip>
        );
      },
    },
    {
      title: 'Trạng thái',
      dataIndex: 'status',
      key: 'status',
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
      width: 120,
      render: (_: any, record: any) => {
        return (
          <Tooltip title={record?.startDate ?? ''}>
            <AppParagraph ellipsis>
              {getDateTimeString(record?.startDate)}
            </AppParagraph>
          </Tooltip>
        );
      },
    },
    {
      title: <IntlMessages id="common.endDate" />,
      dataIndex: 'endDate',
      key: '4',
      width: 120,
      render: (_: any, record: any) => {
        return (
          <Tooltip title={record?.endDate ?? ''}>
            <AppParagraph ellipsis>
              {getDateTimeString(record?.endDate)}
            </AppParagraph>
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
      width: 70,
      render: (_: any, record: any) => {
        const content = (
          <div style={{ display: 'flex' }}>
            <Menu className="popover-menu">
              <Menu.Item
                key={1}
                onClick={() => {
                  handleAction(ActionType.VIEW, record);
                }}
              >
                <AppControlAction variant="view" />
                <IntlMessages id="common.viewDetail" />
              </Menu.Item>
            </Menu>
          </div>
        );
        return (
          taskPermission?.includes(TaskPermission.VIEW_DETAIL) && (
            <AppPopover content={content} placement="topLeft" zIndex={99}>
              <AiOutlineEllipsis
                onClick={(e) => e.stopPropagation()}
                style={{ cursor: 'pointer', fontSize: '22px' }}
              />
            </AppPopover>
          )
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
        const inventories = record?.code;
        const newSearchParams = {
          ...searchParams,
          inventories: inventories,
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
        setDataSource(dataSource || []);
        setColumns(initialColumns);
        setLoading(false);
      };
      fetchEmployeeLogs();
    }
  }, [searchParams, activeValue]);

  const handleAction = (action: ActionType, record: any) => {
    switch (action) {
      case ActionType.VIEW: {
        if (taskPermission?.includes(TaskPermission.VIEW_DETAIL)) {
          setTaskRecord(record);
          setDrawerOpen(true);
        } else {
          message.error(APP_MESSAGE.NO_ACCESS);
        }
        break;
      }
      default: {
        break;
      }
    }
  };

  const handleChangeSearchParams = (values: any, emptyParams?: boolean) => {
    const newSearchParams = {
      ...searchParams,
      ...values,
    };
    const emptyEmpty = ObjectHelper.isEmpty(values);
    const searchWithDefaultValues = ObjectHelper.isEmpty(newSearchParams, [
      'page',
      'pageSize',
      'sortType',
    ]);
    setSearchWithDefaultValues(searchWithDefaultValues);
    setSearchParams(newSearchParams);
    setEmptyParams(!emptyEmpty);
  };

  const handleDoubleClick = (record: any) => {
    handleAction(ActionType.VIEW, record);
  };

  return {
    taskPermission,
    emptyParams,
    total,
    columns,
    loading,
    dataSource,
    currentPage,
    setCurrentPage,
    handleChangeSearchParams,

    drawerOpen,
    setDrawerOpen,
    taskRecord,
    handleDoubleClick,
    searchWithDefaultValues,
  };
};

export default useFunc;

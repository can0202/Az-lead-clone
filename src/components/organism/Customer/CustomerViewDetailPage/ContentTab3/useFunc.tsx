import { Menu, Popover, Tooltip } from 'antd';
import { useEffect, useState } from 'react';
import { useDispatch } from 'react-redux';
import { AiOutlineEllipsis } from 'react-icons/ai';

import { pageSize } from 'shared/constants/AppConst';
import { addLeadingZeros } from 'utils/FormUtils';
import ObjectHelper from 'utils/ObjectHelper';
import IntlMessages from '@crema/utility/IntlMessages';
import AppProgressPercent from 'components/atoms/AppProgressPercent';
import AppTag from 'components/atoms/AppTag';
import AppControlAction from 'components/atoms/AppControlAction';
import { onGetTasks, onGetTasksDetail } from 'redux/actions/Task';
import { getDateTimeString } from 'utils/DateHelper';
import AppParagraph from 'components/atoms/AppPharagraph';
import AvatarGroupDisplay from 'components/molecules/AvatarGroupDisplay';
import AppText from 'components/atoms/AppText';
import AppPopover from 'components/atoms/AppPopover';

const useFunc = (record: any, activeValue: string) => {
  const dispatch = useDispatch();
  const [info, setInfo] = useState<any>(null);
  const [loading, setLoading] = useState(false);
  const [total, setTotal] = useState(0);
  const [currentPage, setCurrentPage] = useState(1);
  const [dataSource, setDataSource] = useState<Array<any> | undefined>(
    undefined,
  );
  const [isSearchAll, setIsSearchAll] = useState(true);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [workRelated, setWorkRelated] = useState<any>(null);
  // Handle Sales Program Modal
  const [isOpenConfirmTransaction, setIsOpenConfirmTransaction] =
    useState(false);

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
      title: 'Mã',
      width: 100,
      dataIndex: 'code',
      key: 'code',
      render: (_: any, record: any) => {
        return (
          <Tooltip title={record?.code}>
            <AppParagraph ellipsis>{record?.code || '-'}</AppParagraph>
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
          <Tooltip title={record?.name || ''}>
            <AppParagraph ellipsis>{record?.name || '-'}</AppParagraph>
          </Tooltip>
        );
      },
    },
    {
      title: 'Trạng thái',
      dataIndex: 'status',
      key: 'status',
      width: 150,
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
            <AppText ellipsis>
              {record?.startDate ? getDateTimeString(record?.startDate) : '-'}
            </AppText>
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
            <AppText ellipsis>
              {record?.endDate ? getDateTimeString(record?.endDate) : '-'}
            </AppText>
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
        const content = (
          <div style={{ display: 'flex' }}>
            <Menu
              className="popover-menu"
              onClick={(e) => {
                e.domEvent.stopPropagation();
                setWorkRelated(record);
                setDrawerOpen(true);
              }}
            >
              <Menu.Item key={1}>
                <AppControlAction variant="view" />
                <IntlMessages id="common.viewDetail" />
              </Menu.Item>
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

  const handleChangeSearchParams = (values: any) => {
    setSearchParams({
      ...searchParams,
      ...values,
    });
  };

  const handleDoubleClickRow = async (record: any) => {
    setWorkRelated(record);
    setDrawerOpen(true);
  };

  return {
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
    workRelated,
    handleDoubleClickRow,
  };
};

export default useFunc;

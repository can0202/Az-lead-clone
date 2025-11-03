import { Tooltip } from 'antd';
import { useEffect, useState } from 'react';
import { useDispatch } from 'react-redux';
import { useIntl } from 'react-intl';

import { pageSize } from 'shared/constants/AppConst';
import { addLeadingZeros } from 'utils/FormUtils';
import IntlMessages from '@crema/utility/IntlMessages';
import AppProgressPercent from 'components/atoms/AppProgressPercent';
import AppTag from 'components/atoms/AppTag';
import { onGetTasks } from 'redux/actions/Task';
import AppText from 'components/atoms/AppText';
import AvatarGroupDisplay from 'components/molecules/AvatarGroupDisplay';
import { getDateTimeString } from 'utils/DateHelper';

const useFunc = (record: any, activeKey: string) => {
  const dispatch = useDispatch();
  const { messages } = useIntl();
  const [loading, setLoading] = useState(false);
  const [total, setTotal] = useState(0);
  const [currentPage, setCurrentPage] = useState(1);
  const [dataSource, setDataSource] = useState<Array<any> | undefined>(
    undefined,
  );
  const [emptyParams, setEmptyParams] = useState(true);

  const [searchParams, setSearchParams] = useState<{
    page: number;
    pageSize: number;
    employeeCode: string;
    types: string[];
    fromDate: string;
    toDate: string;
  }>({
    page: 1,
    pageSize: pageSize.DEFAULT,
    employeeCode: '',
    types: [],
    fromDate: '',
    toDate: '',
  });

  const initialColumns: any = [
    {
      title: 'STT',
      dataIndex: 'index',
      align: 'center',
      width: 50,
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
      key: '2',
      width: 150,
      render: (_: any, record: any) => {
        return (
          <Tooltip title={record?.name ?? ''}>
            <AppText ellipsis>{record?.name ?? '-'}</AppText>
          </Tooltip>
        );
      },
    },
    {
      title: messages['common.startDate'] as string,
      width: 120,
      dataIndex: 'startDate',
      render: (_: any, record: any) => {
        return (
          <Tooltip title={record?.startDate ?? ''}>
            <AppText ellipsis>{getDateTimeString(record?.startDate)}</AppText>
          </Tooltip>
        );
      },
    },
    {
      title: messages['common.endDate'] as string,
      width: 120,
      dataIndex: 'endDate',
      render: (_: any, record: any) => {
        return (
          <Tooltip title={record?.endDate ?? ''}>
            <AppText ellipsis>{getDateTimeString(record?.endDate)}</AppText>
          </Tooltip>
        );
      },
    },
    {
      title: 'Người thực hiện',
      dataIndex: 'assignees',
      key: '4',
      width: 150,
      render: (_: any, record: any) => {
        const assignees: Array<any> = record?.assignees ?? [];
        return <AvatarGroupDisplay items={assignees} justify="start" />;
      },
    },
    {
      index: '5',
      title: <IntlMessages id="common.progress" />,
      dataIndex: 'progress',
      ellipsis: {
        showTitle: false,
      },
      width: 80,
      render: (_: any, record: any) => {
        return (
          <Tooltip title={`${record?.progress ?? 0}%`}>
            <div className="ellipsis-text">
              <AppProgressPercent percent={record?.progress ?? 0} />
            </div>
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
  ];

  const [columns, setColumns] = useState(initialColumns);

  useEffect(() => {
    if (activeKey === '3') {
      const fetchEmployeeLogs = async () => {
        setLoading(true);
        const customerCode = record?.customer?.code;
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
        setDataSource(dataSource || []);
        setColumns(initialColumns);
        setLoading(false);
      };
      fetchEmployeeLogs();
    }
  }, [searchParams, activeKey]);

  const handleChangeSearchParams = (values: any, emptyParams?: boolean) => {
    setSearchParams({
      ...searchParams,
      ...values,
    });
    setEmptyParams(emptyParams);
  };

  return {
    emptyParams,
    total,
    columns,
    loading,
    dataSource,
    currentPage,
    setCurrentPage,
    handleChangeSearchParams,
  };
};

export default useFunc;

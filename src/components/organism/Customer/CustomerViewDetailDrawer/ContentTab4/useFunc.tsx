import { Tooltip } from 'antd';
import { useEffect, useState } from 'react';
import { useDispatch } from 'react-redux';
import { useIntl } from 'react-intl';

import { pageSize } from 'shared/constants/AppConst';
import { addLeadingZeros } from 'utils/FormUtils';
import { onGetCustomerLogs } from 'redux/actions/Customer';
import AppText from 'components/atoms/AppText';
import { getDateTimeString } from 'utils/DateHelper';

const useFunc = (data: any, activeKey: string) => {
  const dispatch = useDispatch();
  const { messages } = useIntl();
  const [emptyParams, setEmptyParams] = useState(true);
  const [loading, setLoading] = useState(false);
  const [total, setTotal] = useState(0);
  const [currentPage, setCurrentPage] = useState(1);
  const [dataSource, setDataSource] = useState<Array<any> | undefined>(
    undefined,
  );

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
      width: 50,
      align: 'center',
    },
    {
      title: messages['common.time'] as string,
      width: 120,
      dataIndex: 'createdDate',
      textAlign: 'center',
      render: (_: any, record: any) => {
        return (
          <Tooltip title={getDateTimeString(record?.createdDate)}>
            <AppText ellipsis>{getDateTimeString(record?.createdDate)}</AppText>
          </Tooltip>
        );
      },
    },
    {
      title: 'Loại',
      dataIndex: 'type',
      key: '4',
      width: 120,
      render: (_: any, record: any) => {
        return (
          <Tooltip title={record?.type?.name ?? ''}>
            <AppText ellipsis>{record?.type?.name ?? '-'}</AppText>
          </Tooltip>
        );
      },
    },
    {
      title: 'Người thực hiện',
      dataIndex: 'assignees',
      key: '4',
      width: 120,
      render: (_: any, record: any) => {
        return (
          <Tooltip title={record?.createdBy?.name ?? ''}>
            <AppText ellipsis>{record?.createdBy?.name ?? ''}</AppText>
          </Tooltip>
        );
      },
    },
    {
      title: 'Nội dung',
      dataIndex: 'content',
      key: '4',
      width: 120,
      render: (_: any, record: any) => {
        return (
          <Tooltip title={record?.description ?? ''}>
            <AppText ellipsis>{record?.description ?? ''}</AppText>
          </Tooltip>
        );
      },
    },
  ];

  const [columns, setColumns] = useState(initialColumns);

  useEffect(() => {
    if (activeKey === '4') {
      const fetchEmployeeLogs = async () => {
        setLoading(true);
        const customerCode = data?.customer?.code;
        const newSearchParams = {
          ...searchParams,
          customerCode: customerCode,
        };
        const res: any = await dispatch(onGetCustomerLogs(newSearchParams));
        const dataSource: Array<any> = [];
        const elements: Array<any> = res?.elements || [];
        const current = res?.currentPage ?? 1;
        elements.map((item: any, index: number) => {
          const page = (current - 1) * pageSize.DEFAULT + index + 1;
          dataSource.push({
            ...item,
            index: addLeadingZeros(
              page,
              page.toString().length + (1 - page.toString().length),
            ),
            id: item.code,
            key: item?.code ? item?.code : index,
            code: item?.code ? item?.code : index,
          });
        });
        setTotal(res?.total ?? 0);
        setCurrentPage(current);
        setDataSource(dataSource);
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
    if (emptyParams != undefined) {
      setEmptyParams(emptyParams);
    }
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

import { Tooltip } from 'antd';
import { useEffect, useState } from 'react';
import { useDispatch } from 'react-redux';

import { pageSize } from 'shared/constants/AppConst';
import { addLeadingZeros } from 'utils/FormUtils';
import ObjectHelper from 'utils/ObjectHelper';
import { onGetEmployeesLogs } from 'redux/actions/Employees';
import AppText from 'components/atoms/AppText';

import { EmployeeViewDetailTabs } from '..';

const useEmployeeDetail = (record: any, activeValue: string) => {
  const dispatch = useDispatch();
  const [info, setInfo] = useState<any>(null);
  const [loading, setLoading] = useState(false);
  const [total, setTotal] = useState(0);
  const [currentPage, setCurrentPage] = useState(1);
  const [dataSource, setDataSource] = useState<Array<any> | undefined>(
    undefined,
  );
  const [isSearchAll, setIsSearchAll] = useState(true);
  const [searchWithDefaultValues, setSearchWithDefaultValues] = useState(true);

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
      title: 'Thời gian',
      width: 120,
      dataIndex: 'joinTime',
      key: '1',
      render: (_: any, record: any) => {
        return (
          <Tooltip title={record?.createdDate}>
            <div className="ellipsis-text">{record?.createdDate ?? ''}</div>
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
            <div className="ellipsis-text">{record?.type?.name ?? ''}</div>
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
            <div className="ellipsis-text">{record?.createdBy?.name ?? ''}</div>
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
            <div className="ellipsis-text">{record?.description ?? ''}</div>
          </Tooltip>
        );
      },
    },
  ];
  const [columns, setColumns] = useState(initialColumns);

  useEffect(() => {
    if (activeValue === EmployeeViewDetailTabs.logs) {
      const fetchEmployeeLogs = async () => {
        setLoading(true);
        const isSearchAll = ObjectHelper.isEmpty(searchParams, [
          'page',
          'pageSize',
          'types',
        ]);
        setIsSearchAll(isSearchAll);
        const employeeCode = record?.code;
        const newSearchParams = {
          ...searchParams,
          employeeCode: employeeCode,
        };

        const res: any = await dispatch(onGetEmployeesLogs(newSearchParams));
        const dataSource: Array<any> = [];
        const elements: Array<any> = res?.elements || [];
        elements.map((item: any, index: number) => {
          dataSource.push({
            ...item,
            index: index,
            id: item.code,
            key: item?.code ? item?.code : index,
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
    ]);
    setSearchWithDefaultValues(searchWithDefaultValues);
    setSearchParams(newSearchParams);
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
    searchWithDefaultValues,
  };
};

export default useEmployeeDetail;

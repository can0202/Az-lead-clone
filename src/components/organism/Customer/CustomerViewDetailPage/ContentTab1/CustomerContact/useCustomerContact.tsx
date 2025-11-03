import { Rate, Tooltip } from 'antd';
import { useEffect, useState } from 'react';

import { pageSize } from 'shared/constants/AppConst';

const useCustomerContact = (dataCustomerInfo: any) => {
  const [currentPage, setCurrentPage] = useState(1);
  const [dataSource, setDataSource] = useState<Array<any> | undefined>(
    undefined,
  );

  const [searchParams, setSearchParams] = useState<{
    page: number;
    pageSize: number;
    searchText: string;
    status: string;
    time: any;
  }>({
    page: 1,
    pageSize: pageSize.DEFAULT,
    searchText: '',
    status: '',
    time: '',
  });
  const initialColumns: any = [
    {
      title: 'STT',
      dataIndex: 'index',
      key: 'index',
      width: 50,
      align: 'center',
    },
    {
      title: 'Họ và tên',
      dataIndex: 'name',
      key: '4',
      width: 120,
      render: (_: any, record: any) => {
        const style = record?.isMain ? '#FF8C1C' : '#dbdbdb';
        return (
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
            <Tooltip title={record?.name}>
              <div className="ellipsis-text">{record?.name}</div>
            </Tooltip>
            {record?.isMain && (
              <Rate count={1} value={1} style={{ color: style }} />
            )}
          </div>
        );
      },
    },
    {
      title: 'Số điện thoại',
      dataIndex: 'phone',
      key: '5',
      width: 120,
      render: (_: any, record: any) => {
        return (
          <Tooltip title={record?.phone}>
            <div className="ellipsis-text">{record?.phone}</div>
          </Tooltip>
        );
      },
    },
    {
      title: 'Email',
      dataIndex: 'email',
      key: '6',
      width: 120,
      render: (_: any, record: any) => {
        return (
          <Tooltip title={record?.email}>
            <div className="ellipsis-text">{record?.email}</div>
          </Tooltip>
        );
      },
    },
    {
      title: 'Địa chỉ',
      dataIndex: 'address',
      key: '7',
      width: 120,
      render: (_: any, record: any) => {
        return (
          <Tooltip title={record?.address}>
            <div className="ellipsis-text">{record?.address}</div>
          </Tooltip>
        );
      },
    },
    {
      title: 'Mối quan hệ',
      dataIndex: 'relation',
      key: '8',
      width: 100,
      render: (text, record) => {
        return (
          <Tooltip title={record?.relation}>
            <div className="ellipsis-text">{record?.relation}</div>
          </Tooltip>
        );
      },
    },
    // {
    //   title: 'Chính',
    //   dataIndex: 'isMain',
    //   key: '8',
    //   width: 100,
    //   align: 'center',
    //   render: (text, record) => {
    //     const style = record?.isMain ? '#D1132A' : '#dbdbdb';
    //     return (
    //       record?.isMain && (
    //         <Rate count={1} value={1} style={{ color: style }} />
    //       )
    //     );
    //   },
    // },
  ];

  const [columns, setColumns] = useState(initialColumns);

  useEffect(() => {
    if (dataCustomerInfo) {
      setColumns(initialColumns);
      const dataSource = dataCustomerInfo?.customerContacts?.map(
        (item: any, index: number) => {
          return {
            ...item,
            index: index + 1,
            key: index + 1,
          };
        },
      );
      setDataSource(dataSource || []);
    }
  }, [dataCustomerInfo]);

  const handleChangeSearchParams = (values: any) => {
    setSearchParams({
      ...searchParams,
      ...values,
    });
  };

  return {
    columns,
    dataSource,
    currentPage,
    setCurrentPage,
    handleChangeSearchParams,
  };
};

export default useCustomerContact;

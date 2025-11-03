import { Tooltip } from 'antd';
import { useEffect, useState } from 'react';
import { useDispatch } from 'react-redux';

import { pageSize } from 'shared/constants/AppConst';
import { addLeadingZeros } from 'utils/FormUtils';
import { onGetCustomersInventoryInterested } from 'redux/actions/Customer';
import AppTag from 'components/atoms/AppTag';
import IntlMessages from '@crema/utility/IntlMessages';
import AppText from 'components/atoms/AppText';

const useFunc = (activeKey: string, record: any) => {
  const dispatch = useDispatch();
  const [info, setInfo] = useState<any>(null);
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
    customerCode: string;
    searchText: string;
    inventoryWarehouseCode: string;
    status: string;
    inventoryCode: string;
    moduleType: string;
  }>({
    page: 1,
    pageSize: pageSize.DEFAULT,
    customerCode: '',
    searchText: '',
    inventoryWarehouseCode: '',
    status: '',
    inventoryCode: '',
    moduleType: '2',
  });
  const initialColumns: any = [
    {
      title: 'STT',
      dataIndex: 'index',
      textAlign: 'center',
      width: 60,
      align: 'center',
    },
    {
      title: <IntlMessages id="common.code" />,
      width: 120,
      dataIndex: 'code',
      key: 'code',
      render: (_: any, record: any) => {
        return (
          <Tooltip title={record?.inventory?.productCode}>
            <AppText ellipsis>{record?.inventory?.productCode}</AppText>
          </Tooltip>
        );
      },
    },
    {
      title: <IntlMessages id="common.realEstateName" />,
      dataIndex: 'name',
      key: '4',
      width: 200,
      render: (_: any, record: any) => {
        return (
          <Tooltip title={record?.inventory?.name ?? ''}>
            <AppText ellipsis>{record?.inventory?.name ?? '-'}</AppText>
          </Tooltip>
        );
      },
    },
    {
      title: 'Kho hàng',
      dataIndex: 'warehouse',
      key: '4',
      width: 120,
      render: (_: any, record: any) => {
        return (
          <Tooltip title={record?.inventory?.inventoryWarehouse?.name ?? ''}>
            <AppText ellipsis>
              {record?.inventory?.inventoryWarehouse?.name}
            </AppText>
          </Tooltip>
        );
      },
    },
    {
      title: 'Trạng thái',
      dataIndex: 'status',
      key: '4',
      width: 120,
      render: (_: any, record: any) => {
        return (
          <AppTag
            title={record?.inventory?.approveStatus?.name}
            color={record?.inventory?.approveStatus?.color}
          />
        );
      },
    },
  ];
  const [columns, setColumns] = useState(initialColumns);

  useEffect(() => {
    if (activeKey === '2') {
      const fetchEmployeeLogs = async () => {
        setLoading(true);
        const customerCode = record?.customer?.code;
        const newSearchParams = {
          ...searchParams,
          customerCode: customerCode,
        };
        const res: any = await dispatch(
          onGetCustomersInventoryInterested(newSearchParams),
        );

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
            id: item?.inventory?.code,
            key: item?.inventory?.code ? item?.inventory?.code : index,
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
  }, [searchParams, activeKey]);

  // Handle Sales Program Modal
  const [isOpenConfirmTransaction, setIsOpenConfirmTransaction] =
    useState(false);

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

    info,
    setInfo,
    isOpenConfirmTransaction,
    setIsOpenConfirmTransaction,
    handleChangeSearchParams,
  };
};

export default useFunc;

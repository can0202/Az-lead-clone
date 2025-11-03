import { Form, Tooltip } from 'antd';
import { useEffect, useState } from 'react';
import { useDispatch } from 'react-redux';
import { useIntl } from 'react-intl';

import { onGetInventories } from 'redux/actions/Inventory';
import { onAddInventoriesToProgram } from 'redux/actions/SalesPrograms';
import { pageSize } from 'shared/constants/AppConst';
import {
  onAddCustomerInventoryInterested,
  onGetCustomersInventoryInterested,
} from 'redux/actions/Customer';
import AppText from 'components/atoms/AppText';
import { AppModalProps } from 'components/molecules/AppModalV3';
import ObjectHelper from 'utils/ObjectHelper';
import { addLeadingZeros } from 'utils/FormUtils';

import { ChooseInventoryType } from '.';

const useChooseInventoryModal = (
  info: {
    action: () => void;
    record: any;
    type: ChooseInventoryType | undefined;
  },
  setIsOpen: (isOpen: boolean) => void,
) => {
  const { action } = info;
  const { messages } = useIntl();
  const dispatch = useDispatch();
  const [total, setTotal] = useState(0);
  const [loading, setLoading] = useState(false);
  const [dataSource, setDataSource] = useState<Array<any> | undefined>(
    undefined,
  );
  const [current, setCurrent] = useState(1);
  const [searchParams, setSearchParams] = useState({
    page: current,
    pageSize: pageSize.DEFAULT,
    searchText: '',
    inventoryWarehouseCode: '',
    status: '',
    excludeInventorySuccess: true,
  });
  const [modalProps, setModalProps] = useState<AppModalProps>({});
  const [searchWithDefaultValues, setSearchWithDefaultValues] = useState(true);

  const [selectedRowKeys, setSelectedRowKeys] = useState<Array<any>>([]);

  const columns: any = [
    {
      index: 'stt',
      title: 'STT',
      width: 50,
      dataIndex: 'index',
    },
    {
      index: 'code',
      title: messages['common.code'] as string,
      width: 150,
      dataIndex: 'code',
    },
    {
      index: 'name',
      title: 'Tên sản phẩm',
      width: 150,
      dataIndex: 'name',
      ellipsis: {
        showTitle: false,
      },
      render: (_, record) => {
        return (
          <Tooltip title={record?.name}>
            <AppText ellipsis>{record?.name}</AppText>
          </Tooltip>
        );
      },
    },
    {
      index: 'inventoryWarehouseName',
      title: messages['common.warehouse'] as string,
      dataIndex: 'inventoryWarehouseName',
      width: 120,
      ellipsis: {
        showTitle: false,
      },
      render: (_, record) => {
        return (
          <Tooltip title={record?.inventoryWarehouseName}>
            <AppText ellipsis>{record?.inventoryWarehouseName}</AppText>
          </Tooltip>
        );
      },
    },
  ];

  useEffect(() => {
    const fetchInventories = async () => {
      setLoading(true);
      const res: any = await dispatch(onGetInventories(searchParams));
      const elements: Array<any> = res?.elements || [];
      const dataSource: any = [];
      const current = res?.currentPage ?? 1;
      elements.forEach((item: any, index: number) => {
        const page = (current - 1) * pageSize.DEFAULT + index + 1;
        dataSource.push({
          index: addLeadingZeros(
            page,
            page.toString().length + (1 - page.toString().length),
          ),
          key: item?.code ? item?.code : index,
          id: item?.code,
          code: item?.code,
          name: item?.name,
          inventoryWarehouseName: item?.inventoryWarehouse?.name,
        });
      });
      setCurrent(searchParams.page);
      setDataSource(dataSource);
      setTotal(res?.total || 0);
      setLoading(false);
    };
    fetchInventories();
  }, [searchParams]);

  const fetchInrestedInventories = async (customerCode: string) => {
    setLoading(true);
    const res: any = await dispatch(
      onGetCustomersInventoryInterested({
        page: 1,
        pageSize: -1,
        customerCode,
        moduleType: 2,
      }),
    );
    const elements: Array<any> = res?.elements || [];
    const selectedRowKeys =
      elements?.map((item: any) => item?.inventory?.code) || [];
    setSelectedRowKeys(selectedRowKeys);
    setLoading(false);
  };

  useEffect(() => {
    const { record, type } = info;
    if (record) {
      if (type === ChooseInventoryType.ADD_INVETORY_INTEREST) {
        const customerCode = record?.code;
        fetchInrestedInventories(customerCode);
      }
    } else {
      const inventories: Array<any> = record?.inventoryInterested || [];
      const selectedRowKeys: Array<any> =
        inventories?.map((item: any) => item?.code) || [];
      setSelectedRowKeys(selectedRowKeys);
    }
  }, [info]);

  const handleChangeSearchParams = (params: any) => {
    const newSearchParams = {
      ...searchParams,
      ...params,
    };
    const searchWithDefaultValues = ObjectHelper.isEmpty(newSearchParams, [
      'page',
      'pageSize',
      'excludeInventorySuccess',
    ]);
    setSearchWithDefaultValues(searchWithDefaultValues);
    setSearchParams(newSearchParams);
  };

  const handleSelectChange = (
    selectedRowKeys: React.Key[],
    selectedRows?: any,
  ) => {
    setSelectedRowKeys(selectedRowKeys);
  };

  const handleSubmit = async (): Promise<void> => {
    const { type, record } = info;
    let res: any = null;
    setModalProps((prev) => ({ ...prev, confirmLoading: true }));
    switch (type) {
      case ChooseInventoryType.CHOOSE_INVENTORY: {
        const salesProgramCode = record?.code;
        res = await dispatch(
          onAddInventoriesToProgram({
            salesProgramCode,
            selectedRowKeys,
          }),
        );
        action();
        break;
      }
      case ChooseInventoryType.ADD_INVETORY_INTEREST: {
        const customerCode = record?.code;
        const inventories: Array<any> = selectedRowKeys.map((code: any) => {
          return {
            code: code,
          };
        });
        const payload = {
          customerCode: customerCode,
          inventories: inventories,
        };
        res = await dispatch(onAddCustomerInventoryInterested(payload));
        action();
        break;
      }
    }
    if (res) {
      removeState();
      setIsOpen(false);
    }
    setModalProps((prev) => ({ ...prev, confirmLoading: false }));
  };

  const handleClose = (): void => {
    removeState();
    setIsOpen(false);
  };

  const removeState = () => {
    setSearchParams({
      page: 1,
      pageSize: pageSize.DEFAULT,
      searchText: '',
      inventoryWarehouseCode: '',
      status: '',
      excludeInventorySuccess: true,
    });
    setTotal(0);
    setDataSource([]);
  };

  return {
    modalProps,
    current,
    setCurrent,
    total,
    loading,
    columns,
    dataSource,
    selectedRowKeys,
    handleSelectChange,
    handleChangeSearchParams,

    handleSubmit,
    handleClose,
    searchWithDefaultValues,
  };
};
export default useChooseInventoryModal;

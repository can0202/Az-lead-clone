import { Form, Tooltip } from 'antd';
import { useEffect, useState } from 'react';
import { useDispatch } from 'react-redux';

import {
  onGetCustomerList,
  onGetCustomersInventoryInterested,
  onUpdateCustomerInventoryInterested,
} from 'redux/actions/Customer';
import IntlMessages from '@crema/utility/IntlMessages';
import { pageSize } from 'shared/constants/AppConst';
import ObjectHelper from 'utils/ObjectHelper';
import AppText from 'components/atoms/AppText';
import { addLeadingZeros } from 'utils/FormUtils';
import { AppModalProps } from 'components/molecules/AppModalV3';

import { ChooseInventoryType } from '.';

const useInterestedCustomersModal = (
  info: {
    action: () => void;
    record: any;
    type: ChooseInventoryType | undefined;
  },
  setDisabled: (value: boolean) => void,
  setIsOpen: (isOpen: boolean) => void,
) => {
  const { action } = info;
  const dispatch = useDispatch();

  const [searchForm] = Form.useForm();
  const [modalProps, setModalProps] = useState<AppModalProps>();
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
  });
  const [selectedRowKeys, setSelectedRowKeys] = useState<Array<any>>([]);
  const [searchWithDefaultValues, setSearchWithDefaultValues] = useState(true);

  const columns: any = [
    {
      index: 'stt',
      title: 'STT',
      width: 50,
      dataIndex: 'index',
      align: 'left',
    },
    {
      index: 'code',
      title: <IntlMessages id="common.customerCode" />,
      width: 100,
      dataIndex: 'code',
      align: 'left',
    },
    {
      index: 'name',
      title: <IntlMessages id="common.fullName" />,
      width: 200,
      dataIndex: 'name',
      align: 'left',
      ellipsis: {
        showTitle: false,
      },
      render: (_: any, record: any) => {
        return (
          <Tooltip title={record?.name}>
            <AppText ellipsis>{record?.name}</AppText>
          </Tooltip>
        );
      },
    },
    {
      index: '3',
      title: <IntlMessages id="common.phone" />,
      dataIndex: 'phone',
      align: 'left',
      width: 120,
      ellipsis: {
        showTitle: false,
      },
    },
  ];

  useEffect(() => {
    const fetchCustomers = async () => {
      setLoading(true);
      const hasParams = ObjectHelper.isEmpty(searchParams, [
        'page',
        'pageSize',
      ]);
      const res: any = await dispatch(onGetCustomerList(searchParams));
      const elements: Array<any> = res?.elements || [];
      const dataSource: any = [];
      elements?.forEach((item: any, index: number) => {
        const page = (current - 1) * pageSize.DEFAULT + index + 1;
        dataSource.push({
          ...item,
          index: addLeadingZeros(
            page,
            page.toString().length + (1 - page.toString().length),
          ),
          key: item?.code,
          id: item?.code,
        });
      });
      setSearchWithDefaultValues(hasParams);
      setCurrent(res?.currentPage || 1);
      setDataSource(dataSource || []);
      setTotal(res?.total || 0);
      setLoading(false);
    };
    fetchCustomers();
  }, [searchParams]);

  const fetchonCustomersInventoryInterested = async () => {
    const { record } = info;
    const code = record?.code;
    const payload = {
      inventoryCode: code,
      page: 1,
      pageSize: -1,
      moduleType: '1',
    };
    const res: any = await dispatch(onGetCustomersInventoryInterested(payload));
    const customers: Array<any> = res?.elements || [];
    const selectedRowKeys = customers?.map((item: any) => item?.customer?.code);
    setSelectedRowKeys(selectedRowKeys);
    setDisabled(customers?.length === 0);
  };

  useEffect(() => {
    const { record } = info;
    if (record) {
      fetchonCustomersInventoryInterested();
    }
  }, [info]);

  const handleChangeSearchParams = (params: any) => {
    setSearchParams({
      ...searchParams,
      ...params,
    });
  };

  const handleSelectChange = (selectedRowKeys: React.Key[]) => {
    const disabled = selectedRowKeys.length === 0;
    setDisabled(disabled);
    setSelectedRowKeys(selectedRowKeys);
  };

  const handleSubmit = async (): Promise<void> => {
    setModalProps((prev) => ({ ...prev, confirmLoading: true }));
    const { record } = info;
    const payload = {
      inventoryCode: record?.code,
      customerCodes: selectedRowKeys,
    };
    const transformedPayload = {
      inventoryCode: payload?.inventoryCode,
      customers: payload?.customerCodes?.map((code: string) => ({ code })),
    };
    const res: any = await dispatch(
      onUpdateCustomerInventoryInterested(transformedPayload),
    );

    setModalProps((prev) => ({ ...prev, confirmLoading: false }));
    if (res) {
      removeState();
      setIsOpen(false);
    }
  };

  const handleClose = (): void => {
    searchForm.resetFields();
    setIsOpen(false);
  };

  const removeState = () => {
    searchForm.resetFields();
    action();
  };

  const handleSearch = () => {
    const searchText = searchForm.getFieldsValue().searchText;
    setSearchParams((pre) => ({
      ...pre,
      page: 1,
      searchText: searchText,
    }));
  };
  // const handleSearch = useCallback(
  //   debounce((e) => {
  //     setSearchParams((pre) => ({
  //       ...pre,
  //       page: 1,
  //       searchText: e.target.value,
  //     }));
  //   }, 300),
  //   [],
  // );

  return {
    modalProps,
    current,
    setCurrent,
    searchForm,
    total,
    loading,
    columns,
    dataSource,

    selectedRowKeys,
    handleSelectChange,
    handleChangeSearchParams,

    handleSubmit,
    handleClose,
    handleSearch,
    searchWithDefaultValues,
  };
};
export default useInterestedCustomersModal;

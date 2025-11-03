import { Form, Tooltip } from 'antd';
import { useCallback, useEffect, useState } from 'react';
import { useIntl } from 'react-intl';
import { useDispatch } from 'react-redux';

import { AppModalProps } from 'components/molecules/AppModalV3';
import { onGetPropertyList } from 'redux/actions/Property';
import { pageSize } from 'shared/constants/AppConst';
import AppText from 'components/atoms/AppText';
import { addLeadingZeros } from 'utils/FormUtils';
import { PropertyFilterProps } from 'types/payload/Property.payload';

const useChoosePropertyModal = (
  propertySelectedRows: Array<any>,
  isOpen: boolean,
) => {
  const { messages } = useIntl();
  const [form] = Form.useForm();
  const dispatch = useDispatch();
  const [modalProps, setModalProps] = useState<AppModalProps>({
    title: messages['common.addPropertyForForm'] as string,
    okText: messages['common.add'] as string,
    cancelText: messages['common.cancel'] as string,
  });
  const [loading, setLoading] = useState(false);
  const initSearchParams: PropertyFilterProps = {
    page: 1,
    pageSize: pageSize.DEFAULT,
    searchText: '',
    isInvisible: false,
  };
  const [propertySearchParams, setPropertySearchParams] =
    useState(initSearchParams);
  const [current, setCurrent] = useState(1);
  const [total, setTotal] = useState(0);
  const [dataSource, setDataSource] = useState<Array<any> | undefined>(
    undefined,
  );
  const [currSelectedRows, setCurrSelectedRows] = useState<Array<any>>([]);

  useEffect(() => {
    if (!isOpen) return;
    const fetchProperties = async () => {
      setLoading(true);
      const res: any = await dispatch(onGetPropertyList(propertySearchParams));
      const elements: Array<any> = res?.elements || [];
      const dataSource: Array<any> = [];
      const current = res?.currentPage || 1;
      elements.map((item: any, index: number) => {
        const page = (current - 1) * pageSize.DEFAULT + index + 1;
        dataSource.push({
          ...item,
          id: item?.code,
          key: item?.code ? item?.code : index,
          code: item?.code,
          index: addLeadingZeros(
            page,
            page.toString().length + (1 - page.toString().length),
          ),
        });
      });
      setCurrent(current);
      setTotal(res?.total || 0);
      setDataSource(dataSource);
      setLoading(false);
    };
    fetchProperties();
  }, [propertySearchParams, isOpen]);

  useEffect(() => {
    if (!isOpen) {
      setPropertySearchParams(initSearchParams);
      return;
    }
  }, [isOpen]);

  useEffect(() => {
    if (!isOpen) return;
    setCurrSelectedRows(propertySelectedRows);
  }, [propertySelectedRows, isOpen]);

  const handleChangeSearchParams = (params: any) => {
    setPropertySearchParams({
      ...propertySearchParams,
      ...params,
    });
  };

  const columns: any = [
    {
      index: 'code',
      title: messages['common.code'] as string,
      width: 50,
      dataIndex: 'code',
    },
    {
      index: '2',
      title: messages['common.name'] as string,
      width: 120,
      dataIndex: 'name',
      ellipsis: {
        showTitle: false,
      },
    },
    {
      index: '3',
      title: messages['common.dataType'] as string,
      width: 120,
      dataIndex: 'dataType',
      ellipsis: {
        showTitle: false,
      },
      render: (_: any, record: any) => {
        return (
          <Tooltip title={record?.configDataType?.name ?? ''}>
            <AppText ellipsis>{record?.configDataType?.name ?? ''}</AppText>
          </Tooltip>
        );
      },
    },
  ];

  const handleSelectChange = useCallback(
    async (selectedRowKeys: React.Key[], selectedRows: Array<any>) => {
      setCurrSelectedRows(selectedRows);
    },
    [],
  );

  return {
    currSelectedRows,
    form,
    modalProps,

    loading,
    current,
    total,
    columns,
    dataSource,
    handleSelectChange,
    handleChangeSearchParams,
  };
};

export default useChoosePropertyModal;

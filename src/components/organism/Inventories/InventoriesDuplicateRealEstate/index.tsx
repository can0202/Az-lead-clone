import { Col, Row, Tooltip } from 'antd';
import { useEffect, useState } from 'react';
import { useIntl } from 'react-intl';
import { useDispatch } from 'react-redux';

import AppText from 'components/atoms/AppText';
import AppTable from 'components/atoms/AppTable';
import IntlMessages from '@crema/utility/IntlMessages';
import { onGetDuplicateInventories } from 'redux/actions/Inventory';
import { pageSize } from 'shared/constants/AppConst';
import { getDateTimeString } from 'utils/DateHelper';
import { addLeadingZeros } from 'utils/FormUtils';
import AppInput from 'components/atoms/AppInput';
import AppButton from 'components/atoms/AppButton';
import AppTag from 'components/atoms/AppTag';

type PropsTypes = {
  productCode: string;
  warehouseCode: string;
};
const InventoriesDuplicateRealEstate = (props: PropsTypes) => {
  const { productCode } = props;
  const { messages } = useIntl();
  const dispatch = useDispatch();
  const [loading, setLoading] = useState(false);
  const [searchText, setSearchText] = useState('');

  const [searchParams, setSearchParams] = useState({
    page: 1,
    pageSize: pageSize.DEFAULT,
    inventoryWarehouseCode: '',
    productCode: '',
    searchText: '',
  });
  const [total, setTotal] = useState(0);
  const [current, setCurrent] = useState(1);
  const [dataSource, setDataSource] = useState([]);

  const columns: any = [
    {
      title: <IntlMessages id="common.stt" />,
      dataIndex: 'index',
      key: 'index',
      width: 50,
      render: (text, record) => {
        const index = record?.index;
        const page = (current - 1) * pageSize.DEFAULT + index + 1;
        return (
          <AppText ellipsis>
            {addLeadingZeros(
              page,
              page.toString().length + (1 - page.toString().length),
            )}
          </AppText>
        );
      },
      align: 'center',
    },
    {
      title: 'Mã',
      dataIndex: 'productCode',
      key: 'productCode',
      width: 150,
      render: (_, record) => {
        return (
          <AppText ellipsis>
            <a
              style={{ cursor: 'pointer', textDecoration: 'underline' }}
              href={record?.webUrl}
              target="_blank"
            >
              {record?.productCode || ''}
            </a>
          </AppText>
        );
      },
    },
    {
      title: messages['common.productName'] as string,
      dataIndex: 'name',
      key: 'name',
      width: 150,
      render: (_, record) => {
        return (
          <AppText ellipsis>
            <a
              style={{ cursor: 'pointer', textDecoration: 'underline' }}
              href={record?.webUrl}
              target="_blank"
            >
              {record?.name || ''}
            </a>
          </AppText>
        );
      },
    },
    {
      title: messages['common.price'] as string,
      dataIndex: 'priceText',
      key: 'priceText',
      width: 150,
    },
    {
      title: messages['common.status'] as string,
      dataIndex: 'approveStatus',
      key: 'approveStatus',
      width: 120,
      render: (text, record) => {
        const status = record?.approveStatus;
        return <AppTag title={status?.name} color={status?.color} />;
      },
    },
    {
      title: messages['common.warehouse'] as string,
      dataIndex: 'warehouse',
      key: 'warehouse',
      width: 150,
      render: (_, record) => {
        return (
          <AppText ellipsis>{record?.inventoryWarehouse?.name || ''}</AppText>
        );
      },
    },
    {
      title: messages['common.creator'] as string,
      dataIndex: 'creator',
      key: 'creator',
      width: 150,
      render: (_, record) => {
        return <AppText ellipsis>{record?.createdBy?.name || ''}</AppText>;
      },
    },
    {
      title: messages['common.createdDate'] as string,
      dataIndex: 'createdDate',
      key: 'createdDate',
      width: 150,
      render: (_, record) => {
        return (
          <Tooltip title={record?.createdDate ?? ''}>
            <AppText ellipsis>{getDateTimeString(record?.createdDate)}</AppText>
          </Tooltip>
        );
      },
    },
  ];

  const fetchInventories = async () => {
    setLoading(true);
    const params = {
      ...searchParams,
      productCode: productCode,
    };
    const res: any = await dispatch(onGetDuplicateInventories(params));
    let elements: Array<any> = res?.elements || [];
    elements = elements.map((item: any, index: number) => {
      return {
        ...item,
        index: index,
        key: item.code,
      };
    });
    setDataSource(elements);
    setTotal(res?.total ?? 0);
    setLoading(false);
  };

  useEffect(() => {
    fetchInventories();
  }, [searchParams, productCode]);

  const handleChangeSearchParams = (params: any) => {
    setSearchParams({
      ...searchParams,
      ...params,
    });
  };
  return (
    <div>
      <Row style={{ height: '100%', marginBottom: '16px' }} gutter={[16, 0]}>
        <Col flex={'auto'}>
          <AppInput
            type="text"
            placeholder={messages['common.inventoriesSearchHint'] as string}
            value={searchText}
            onChange={(e) => setSearchText(e.target.value)}
          />
        </Col>
        <Col flex={'140px'}>
          <AppButton
            type="primary"
            onClick={() => handleChangeSearchParams({ searchText: searchText })}
          >
            <IntlMessages id="common.search" />
          </AppButton>
        </Col>
      </Row>
      <AppTable
        total={total}
        style={{ marginTop: 0 }}
        current={current}
        setCurrent={setCurrent}
        loading={loading}
        columns={columns}
        dataSource={dataSource}
        scroll={{ y: 'calc(100vh - 315px)' }}
        handleChangePage={handleChangeSearchParams}
        className="table_modal_fullheight"
      />
    </div>
  );
};

export default InventoriesDuplicateRealEstate;

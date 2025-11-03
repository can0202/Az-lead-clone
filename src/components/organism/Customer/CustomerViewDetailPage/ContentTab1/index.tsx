import { Col, Row } from 'antd';
import React, { useEffect, useState } from 'react';
import { useDispatch } from 'react-redux';

import AppCollapse from 'components/atoms/AppCollapse';
import AppLoader from '@crema/components/AppLoader';
import { onGetCustomerDetailByCode } from 'redux/actions/Customer';
import { API_RESPONSE_CODE } from 'shared/constants/AppVariables';
import ErrorResponse from 'components/molecules/ErrorResponse';
import { APIResponse } from 'types/models/Common';

import GeneralInfo from './GeneralInformation';
import CustomerCare from './CustomerCare';
import CustomerWorkPerform from './CustomerWorkPerform';
import CustomerContact from './CustomerContact';
import styles from '../style.module.scss';

type PropsTypes = {
  record: any;
  activeValue: string;
};

const ContentTab1 = (props: PropsTypes) => {
  const { record, activeValue } = props;
  const dispatch = useDispatch();
  const [res, setRes] = useState<APIResponse>();
  const [loading, setLoading] = useState(false);
  const [customer, setCustomer] = useState<any>(null);

  useEffect(() => {
    if (activeValue === '1') {
      const fetchCustomerDetails = async (customerCode: string) => {
        if (!customerCode) return;
        setLoading(true);
        const res: any = await dispatch(
          onGetCustomerDetailByCode(customerCode, true),
        );
        const data = res?.data;
        setRes(res);
        setCustomer(data);
        setLoading(false);
      };
      const customerCode = record?.code;
      fetchCustomerDetails(customerCode);
    }
  }, [record, activeValue]);

  const itemsCollapse = [
    {
      key: '1',
      label: 'I. Thông tin chung',
      children: <GeneralInfo dataCustomerInfo={customer} />,
    },
    {
      key: '2',
      label: 'II. Chăm sóc khách hàng',
      children: <CustomerCare dataCustomerInfo={customer} />,
    },
  ];

  const itemsCollapseRight = [
    {
      key: '3',
      label: 'III. Thực hiện bổ sung',
      children: <CustomerWorkPerform dataCustomerInfo={customer} />,
    },
    {
      key: '4',
      label: 'IV. Thông tin người liên hệ',
      children: <CustomerContact dataCustomerInfo={customer} />,
    },
  ];
  if (loading)
    return (
      <div
        style={{
          overflow: 'auto',
          overflowX: 'hidden',
          height: 'calc(100vh - 330px)',
        }}
      >
        <AppLoader />
      </div>
    );

  if ((res?.code != API_RESPONSE_CODE.SUCCESS || res?.subCode) && !loading) {
    return <ErrorResponse data={res} />;
  }
  return (
    <Row gutter={[16, 16]} className={styles.collapse_customer}>
      <Col xs={24} md={24} lg={24} xl={14} className={styles.left_content}>
        <AppCollapse
          items={itemsCollapse}
          defaultActiveKey={itemsCollapse?.map((item) => item?.key)}
        />
      </Col>
      <Col xs={24} md={24} lg={24} xl={10} className={styles.add_info}>
        <AppCollapse
          items={itemsCollapseRight}
          defaultActiveKey={itemsCollapseRight?.map((item) => item?.key)}
        />
      </Col>
    </Row>
  );
};

export default ContentTab1;

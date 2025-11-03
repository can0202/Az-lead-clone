import React, { useEffect, useState } from 'react';
import { useDispatch } from 'react-redux';

import { onGetCustomerDetailByCode } from 'redux/actions/Customer';
import AppCollapse from 'components/atoms/AppCollapse';
import GeneralInfo from 'components/organism/Customer/CustomerViewDetail/ContentTab1/GeneralInformation';
import CustomerCare from 'components/organism/Customer/CustomerViewDetail/ContentTab1/CustomerCare';
import CustomerWorkPerform from 'components/organism/Customer/CustomerViewDetail/ContentTab1/CustomerWorkPerform';
import CustomerContact from 'components/organism/Customer/CustomerViewDetail/ContentTab1/CustomerContact';
import AppLoader from '@crema/components/AppLoader';
import { API_RESPONSE_CODE } from 'shared/constants/AppVariables';
import ErrorResponse from 'components/molecules/ErrorResponse';
import { APIResponse } from 'types/models/Common';

type PropsTypes = {
  record: any;
  activeKey: string;
};

const ContentTab1 = (props: PropsTypes) => {
  const dispatch = useDispatch();
  const { record, activeKey } = props;
  const [res, setRes] = useState<APIResponse>(null);
  const [loading, setLoading] = useState<boolean>(false);
  const [dataCustomerInfo, setDataCustomerInfo] = useState<any>(null);

  useEffect(() => {
    if (activeKey === '1') {
      const fetchCustomerDetails = async (customerCode: string) => {
        if (!customerCode) return;
        setLoading(true);
        const res: any = await dispatch(
          onGetCustomerDetailByCode(customerCode, true),
        );
        const data = res?.data;
        setRes(res);
        setDataCustomerInfo(data);
        setLoading(false);
      };
      const customerCode = record?.customer?.code;
      fetchCustomerDetails(customerCode);
    }
  }, [record, activeKey]);

  const itemsCollapse = [
    {
      key: '1',
      label: 'I. Thông tin chung',
      children: <GeneralInfo dataCustomerInfo={dataCustomerInfo} />,
    },
    {
      key: '2',
      label: 'II. Chăm sóc khách hàng',
      children: <CustomerCare dataCustomerInfo={dataCustomerInfo} />,
    },
    {
      key: '3',
      label: 'III. Thực hiện bổ sung',
      children: <CustomerWorkPerform dataCustomerInfo={dataCustomerInfo} />,
    },
    {
      key: '4',
      label: 'IV. Thông tin người liên hệ',
      children: <CustomerContact dataCustomerInfo={dataCustomerInfo} />,
    },
  ];

  if ((res?.code != API_RESPONSE_CODE.SUCCESS || res?.subCode) && !loading) {
    return <ErrorResponse data={res} />;
  }

  return (
    <>
      {loading ? (
        <div style={{ textAlign: 'center', height: '100%' }}>
          <AppLoader />
        </div>
      ) : (
        <div
          style={{
            height: '100%',
            overflow: 'auto',
            paddingRight: '8px',
            overflowX: 'hidden',
          }}
        >
          <AppCollapse
            items={itemsCollapse}
            defaultActiveKey={itemsCollapse?.map((item) => item?.key)}
          />
        </div>
      )}
    </>
  );
};

export default ContentTab1;

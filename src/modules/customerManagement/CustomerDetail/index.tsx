import { Card, Flex } from 'antd';
import { useEffect, useState } from 'react';
import { useDispatch } from 'react-redux';

import AppLoader from '@crema/components/AppLoader';
import AppCard from 'components/atoms/AppCard';
import CustomerViewDetailPage from 'components/organism/Customer/CustomerViewDetailPage';
import NotFound from 'components/organism/Task/TaskError/NotFound';
import Error403 from 'modules/errorPages/Error403';
import Error404 from 'modules/errorPages/Error404';
import Error404Page from 'modules/errorPages/Error404Page';
import { onGetCustomerAccess } from 'redux/actions/Customer';

type PropsTypes = {
  p: string;
  code: string;
};
const CustomerDetail = (props: PropsTypes) => {
  const dispatch = useDispatch();
  const { p, code } = props;

  const [loading, setLoading] = useState(true);
  const [resCode, setResCode] = useState(null);
  const [message, setMessage] = useState('');

  useEffect(() => {
    const fetchCustomerAccess = async () => {
      if (!code) {
        setTimeout(() => {
          setLoading(false);
        }, 200);
        return;
      }
      setLoading(true);
      const res: any = await dispatch(onGetCustomerAccess(code, p));
      setResCode(res?.subCode || res?.code);
      setMessage(res?.message);
      setLoading(false);
    };
    fetchCustomerAccess();
  }, [code]);

  const renderComponent = () => {
    if (loading) return <AppLoader />;
    const record = {
      code: code,
    };
    switch (resCode) {
      case 1404:
        return (
          <Flex align="center" justify="center" style={{ height: '100%' }}>
            <Error404Page />
          </Flex>
        );
      case 1403:
        return (
          <Flex align="center" justify="center" style={{ height: '100%' }}>
            <Error403 />
          </Flex>
        );
      case 1201:
        return (
          <Flex align="center" justify="center" style={{ height: '100%' }}>
            <NotFound title={message} />
          </Flex>
        );
      case 1200:
        return <CustomerViewDetailPage record={record} />;
      default:
        return (
          <Flex align="center" justify="center" style={{ height: '100%' }}>
            <NotFound title={message} />
          </Flex>
        );
    }
  };

  return (
    <div className="content-wrapper">
      <AppCard
        style={{
          height: 'calc(100vh - 112px)',
          display: `block`,
          overflow: 'hidden',
        }}
        styles={{
          body: {
            height: 'calc(100vh - 112px)',
            padding: 0,
          },
        }}
      >
        {renderComponent()}
      </AppCard>
    </div>
  );
};
export default CustomerDetail;

import { Flex } from 'antd';
import { useEffect, useState } from 'react';
import { useDispatch } from 'react-redux';

import AppLoader from '@crema/components/AppLoader';
import AppCard from 'components/atoms/AppCard';
import InventoryViewDetailPage from 'components/organism/Inventories/InventoryViewDetailPage';
import NotFound from 'components/organism/Task/TaskError/NotFound';
import Error403 from 'modules/errorPages/Error403';
import Error404Page from 'modules/errorPages/Error404Page';
import { onGetInventoryAccess } from 'redux/actions/Inventory';

type PropsTypes = {
  p: string;
  inventoryCode: string;
};
const InventoryWarehouseDetail = (props: PropsTypes) => {
  const dispatch = useDispatch();
  const { p, inventoryCode } = props;

  const [loading, setLoading] = useState(true);
  const [resCode, setResCode] = useState(null);
  const [message, setMessage] = useState('');

  useEffect(() => {
    const fetchInventoryAccess = async () => {
      if (!p) {
        setTimeout(() => {
          setLoading(false);
        }, 200);
        return;
      }
      setLoading(true);
      const res: any = await dispatch(onGetInventoryAccess(inventoryCode, p));
      setResCode(res?.subCode);
      setMessage(res?.message);
      setLoading(false);
    };
    fetchInventoryAccess();
  }, [p]);

  const renderComponent = () => {
    if (loading) return <AppLoader />;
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
            <Error403 />;
          </Flex>
        );
      case 1200: {
        const record = {
          code: inventoryCode,
        };
        return <InventoryViewDetailPage record={record} />;
      }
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
            height: '100%',
            padding: 0,
          },
        }}
      >
        {renderComponent()}
      </AppCard>
    </div>
  );
};
export default InventoryWarehouseDetail;

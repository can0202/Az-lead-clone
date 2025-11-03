import { Flex } from 'antd';
import { memo, useEffect, useState } from 'react';
import { useDispatch } from 'react-redux';

import AppLoader from '@crema/components/AppLoader';
import AppCard from 'components/atoms/AppCard';
import NotFound from 'components/organism/Task/TaskError/NotFound';
import TaskViewDetailPage from 'components/organism/Task/TaskViewDetailPage';
import Error403 from 'modules/errorPages/Error403';
import Error404Page from 'modules/errorPages/Error404Page';
import { onCheckTaskAccess } from 'redux/actions/Task';

type PropsTypes = {
  taskCode: string;
  p: string;
};
const TaskDetail = (props: PropsTypes) => {
  const dispatch = useDispatch();
  const { taskCode, p } = props;

  const [loading, setLoading] = useState(true);
  const [resCode, setResCode] = useState(null);
  const [message, setMessage] = useState('');

  useEffect(() => {
    const fetchTaskAccess = async () => {
      if (!p) {
        setTimeout(() => {
          setLoading(false);
        }, 200);
        return;
      }
      setLoading(true);
      const res: any = await dispatch(onCheckTaskAccess(taskCode, p));
      setResCode(res?.subCode || res?.code);
      setMessage(res?.message);
      setLoading(false);
    };
    fetchTaskAccess();
  }, [p, taskCode]);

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
      case 1200:
        const record = {
          code: taskCode,
        };
        return <TaskViewDetailPage record={record} />;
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
          height: 'calc(100vh - 110px)',
          display: `block`,
          overflow: 'hidden',
        }}
        styles={{
          body: {
            height: 'calc(100vh - 110px)',
            padding: 0,
          },
        }}
      >
        {renderComponent()}
      </AppCard>
    </div>
  );
};
export default memo(TaskDetail);

import { useIntl } from 'react-intl';
import { memo, useEffect, useState } from 'react';
import { useDispatch } from 'react-redux';

import { onGetRecentActivities } from 'redux/actions/Dashboard';
import RecentlyDashboard from 'components/molecules/RecentlyDashboard';

const RecentActivity = () => {
  const { messages } = useIntl();
  const dispatch = useDispatch();
  const [loading, setLoading] = useState(false);
  const [dataSource, setDataSource] = useState<Array<any>>([]);
  const fetchRecentActivities = async () => {
    setLoading(true);
    const payload = {
      page: 1,
      pageSize: 10,
    };
    const res: any = await dispatch(onGetRecentActivities(payload));
    const activities = res || [];
    setDataSource(activities);
    setLoading(false);
  };

  useEffect(() => {
    fetchRecentActivities();
  }, []);
  return (
    <RecentlyDashboard
      title={messages['common.recentActivity'] as string}
      dataSource={dataSource}
      loading={loading}
      handleClick={fetchRecentActivities}
      isActivity={true}
    />
  );
};

export default memo(RecentActivity);

import { useIntl } from 'react-intl';
import { memo, useEffect, useState } from 'react';
import { useDispatch } from 'react-redux';

import { onGetRecentComments } from 'redux/actions/Dashboard';
import RecentlyDashboard from 'components/molecules/RecentlyDashboard';

const RecentlyDiscussed = () => {
  const { messages } = useIntl();
  const dispatch = useDispatch();
  const [loading, setLoading] = useState(false);
  const [dataSource, setDataSource] = useState<Array<any>>([]);
  const fetchRecentDiscussed = async () => {
    setLoading(true);
    const payload = {
      page: 1,
      pageSize: 10,
    };
    const res: any = await dispatch(onGetRecentComments(payload));
    let elements: Array<any> = res?.elements || [];
    elements = elements?.map((item: any, index: number) => ({
      ...item,
      index: index,
    }));
    setDataSource(elements);
    setLoading(false);
  };

  useEffect(() => {
    fetchRecentDiscussed();
  }, []);

  return (
    <RecentlyDashboard
      title={messages['common.recentDiscussed'] as string}
      dataSource={dataSource}
      loading={loading}
      handleClick={fetchRecentDiscussed}
    />
  );
};

export default memo(RecentlyDiscussed);

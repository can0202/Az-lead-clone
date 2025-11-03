import { useEffect, useState } from 'react';
import { useDispatch } from 'react-redux';
import { onSearchNotificationByGroup } from 'redux/actions/Notification';

const useTabChildren = (code: string, activeKey: string) => {
  const dispatch = useDispatch();

  const [loading, setLoading] = useState(false);
  const [listDataSource, setListDataSource] = useState([]);
  const fetchNotificationsByGroup = async (loadmore?: boolean) => {
    setLoading(true);
    const reqParams = {
      page: 1,
      pageSize: 100,
      group: code || '0',
    };
    const res: any = await dispatch(onSearchNotificationByGroup(reqParams));
    if (res) {
      const elements = res?.elements || [];
      const items = elements?.map((item: any) => ({
        ...item,
      }));
      setListDataSource(items);
    }
    setLoading(false);
  };
  useEffect(() => {
    if (activeKey == code) {
      fetchNotificationsByGroup();
    }
  }, [activeKey]);
  return { loading, listDataSource, fetchNotificationsByGroup };
};

export default useTabChildren;

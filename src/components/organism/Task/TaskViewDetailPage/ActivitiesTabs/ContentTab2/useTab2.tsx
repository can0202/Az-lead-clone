import { useEffect, useState } from 'react';
import { useDispatch } from 'react-redux';

import { pageSize } from 'shared/constants/AppConst';
import { onGetTaskLogs } from 'redux/actions/Task';

const useTab2 = (activeValue: string, record: any) => {
  const dispatch = useDispatch();
  const [total, setTotal] = useState(0);
  const [loading, setLoading] = useState(false);
  const [currentPage, setCurrentPage] = useState(1);
  const [logList, setLogList] = useState<any>([]);
  const [searchParams, setSearchParams] = useState<{
    page: number;
    pageSize: number;
    searchText: string;
    taskCode: string;
    types: any;
  }>({
    page: 1,
    pageSize: pageSize.DEFAULT,
    searchText: '',
    taskCode: '',
    types: '',
  });

  const fetchTaskLogs = async (loadmore?: boolean) => {
    const code = record?.code;
    if (!code) return;
    setLoading(true);
    const newSearchParams = {
      ...searchParams,
      page: loadmore ? currentPage + 1 : 1,
      pageSize: pageSize.DEFAULT,
      isLoadMore: true,
      taskCode: code,
    };
    const res: any = await dispatch(onGetTaskLogs(newSearchParams));
    const dataList: Array<any> = res?.elements || [];
    const data = loadmore ? [...logList, ...dataList] : dataList;
    const totalItems = res?.total || 0;
    const totalPages = Math.ceil(totalItems / pageSize.DEFAULT);
    setTotal(totalPages);
    setLogList(data);
    setLoading(false);
  };

  useEffect(() => {
    if (activeValue === '2') {
      fetchTaskLogs();
    }
  }, [record, searchParams, activeValue]);

  const handleLoadMoreData = async () => {
    await fetchTaskLogs(true);
  };

  return {
    loading,
    total,
    logList,
    currentPage,
    handleLoadMoreData,
  };
};

export default useTab2;

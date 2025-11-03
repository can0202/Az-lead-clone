import { ColorPicker } from 'antd';
import { useEffect, useState } from 'react';
import { useDispatch } from 'react-redux';

import { onGetWorkflowDetail } from 'redux/actions/Workflow';

const useWorkFlowDetail = (record: any) => {
  const dispatch = useDispatch();
  const [loading, setLoading] = useState<boolean>(false);
  const [dataSource, setDataSource] = useState<Array<any>>([]);
  const [workflowDetail, setWorkflowDetail] = useState<any>(null);
  const columns: any = [
    {
      title: 'STT',
      dataIndex: 'index',
      width: 50,
      align: 'center',
    },
    {
      title: 'Tên',
      dataIndex: 'name',
      width: 'auto',
    },
    {
      title: 'Màu sắc',
      dataIndex: 'color',
      width: 'auto',
      render: (text, record) => {
        return <ColorPicker value={record?.color ?? '#bdbdbd'} disabled />;
      },
    },
  ];

  useEffect(() => {
    if (record) {
      setLoading(true);
      const dataSource: any = [];
      const fetchWorkflowDetails = async (workflowCode: string) => {
        const res: any =
          (await dispatch(onGetWorkflowDetail(workflowCode))) ?? {};
        res?.workflowDetails?.forEach((item: any, index: any) => {
          dataSource?.push({
            ...item,
            key: index,
            index: index + 1,
            name: item?.name,
            id: index,
          });
        });
        setDataSource(dataSource);
        setWorkflowDetail(res);
        setLoading(false);
      };
      fetchWorkflowDetails(record?.code);
    }
  }, [record]);

  return {
    loading,
    columns,
    dataSource,
    workflowDetail,
  };
};

export default useWorkFlowDetail;

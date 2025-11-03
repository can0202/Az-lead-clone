import { useEffect, useState } from 'react';
import { useDispatch } from 'react-redux';

import { onGetPickListByCode } from 'redux/actions/PickList';

const usePickListDetail = (record: any) => {
  const dispatch = useDispatch();
  const [loading, setLoading] = useState(false);
  const [pickListDetail, setPickListDetail] = useState<any>();
  const [dataSource, setDataSource] = useState<Array<any>>([]);
  const columns: any = [
    {
      title: 'STT',
      dataIndex: 'index',
      width: 60,
      align: 'center',
    },
    {
      title: 'Giá trị',
      dataIndex: 'value',
      width: 'auto',
    },
  ];

  useEffect(() => {
    const fetchPickListDetail = async () => {
      const pickLickCode = record?.code;
      if (!pickLickCode) {
        return;
      }
      setLoading(true);
      const res: any = await dispatch(onGetPickListByCode(pickLickCode));
      const dataSource: any = [];
      res?.configPickListOptions?.forEach((item: any, index: any) => {
        dataSource?.push({
          ...item,
          key: index + 1,
          index: index + 1,
          value: item?.name,
          id: index,
        });
      });
      setDataSource(dataSource);
      setPickListDetail(res);
      setLoading(false);
    };
    fetchPickListDetail();
  }, [record]);

  return {
    loading,
    pickListDetail,
    columns,
    dataSource,
  };
};

export default usePickListDetail;

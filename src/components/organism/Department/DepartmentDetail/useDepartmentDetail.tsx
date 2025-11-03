import { useEffect, useState } from 'react';
import { useDispatch } from 'react-redux';

import { onGetDepartmentDetail } from 'redux/actions/Departments';

const useDepartmentDetail = (info: any) => {
  const dispatch = useDispatch();
  const [employee, setEmployee] = useState<any>();
  const [position, setPosition] = useState<any>();
  const [deparmentDetail, setDepartmentDetail] = useState<any>();
  const [loading, setLoading] = useState<boolean>(false);
  const fetchDepartmentDetail = async (code: string) => {
    if (!code) return;
    setLoading(true);
    const res: any = await dispatch(onGetDepartmentDetail(code));
    setLoading(false);
    const { managerWorkSpace } = res;
    const employee = managerWorkSpace?.employee;
    const position = managerWorkSpace?.position;
    setEmployee(employee);
    setPosition(position);
    setDepartmentDetail(res);
  };
  useEffect(() => {
    const { record } = info;
    fetchDepartmentDetail(record?.code);
  }, [info]);

  return { employee, position, deparmentDetail, loading };
};

export default useDepartmentDetail;

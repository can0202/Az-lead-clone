import { useEffect, useState } from 'react';
import { useDispatch } from 'react-redux';

import { onGetEmployeeVerificationDetail } from 'redux/actions/Auth';

export const useIdentificationInformationTab = (record, activeValue) => {
  const dispatch = useDispatch();

  const [employee, setEmployee] = useState<any>(null);
  const [approvalHistories, setApprovalHistories] = useState<Array<any>>([]);
  const [loading, setLoading] = useState<boolean>(false);
  const fetchEmployeeVerificationDetail = async () => {
    setLoading(true);
    const code = record?.code;
    const res: any = await dispatch(onGetEmployeeVerificationDetail(code));
    const approvalHistories = res?.approvalHistories ?? [];
    setEmployee(res);
    setApprovalHistories(approvalHistories);
    setLoading(false);
  };
  useEffect(() => {
    fetchEmployeeVerificationDetail();
  }, []);
  return { loading, employee, approvalHistories };
};

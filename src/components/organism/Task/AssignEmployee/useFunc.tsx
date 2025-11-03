import { FormInstance } from 'antd/lib';
import { useEffect, useState } from 'react';

import { pageSize } from 'shared/constants/AppConst';
import { LeftDepartment } from 'types/models/Employee';
import { getOptionsByValues } from 'utils/ObjectHelper';

const useAssignStaffInCharge = (form: FormInstance, record: any) => {
  const [initEmployees, setInitEmployees] = useState<any>([]);
  const initEmployeeSearchParams = {
    page: 1,
    pageSize: pageSize.DEFAULT,
    taskEmployeeType: 2,
    isLoadMore: true,
    isAlphabet: true,
    viewMode: true,
    projectCode: record?.project?.code ?? '',
    leftDepartment: LeftDepartment.STILL_WORK,
  };
  const [employeeSearchParams, setEmployeeSearchParams] = useState<any>(null);

  useEffect(() => {
    if (record) {
      const assignees: Array<any> = record?.assignees ?? [];
      const options: Array<any> = getOptionsByValues(assignees);
      form.setFieldsValue({ employees: options?.map((item) => item.value) });
      setInitEmployees(options);
      setEmployeeSearchParams(initEmployeeSearchParams);
    }
  }, [record]);

  return {
    initEmployees,
    employeeSearchParams,
    setEmployeeSearchParams,
  };
};
export default useAssignStaffInCharge;

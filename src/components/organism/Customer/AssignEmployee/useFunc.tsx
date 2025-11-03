import { FormInstance } from 'antd/lib';
import { debounce } from 'lodash';
import { useCallback, useEffect, useState } from 'react';

import { AppModalProps } from 'components/molecules/AppModalV3';
import { pageSize } from 'shared/constants/AppConst';
import { EmployeeStatus } from 'shared/constants/AppStatus';
import { LeftDepartment } from 'types/models/Employee';
import { checkValidateForm } from 'utils/FormUtils';
import { getOptionsByValues } from 'utils/ObjectHelper';

const useAssignStaffInCharge = (
  form: FormInstance,
  staffInCharges: Array<any>,
  handleChangeModalProps: (data: AppModalProps) => void,
) => {
  const [initEmployees, setInitEmployees] = useState<Array<any>>([]);
  const [employeeSearchParams, setEmployeeSearchParams] = useState<any>({
    page: 1,
    pageSize: pageSize.LOAD_MORE,
    status: [
      EmployeeStatus.ACTIVE,
      EmployeeStatus.ON_LEAVE,
      EmployeeStatus.MATERNITY_LEAVE,
      EmployeeStatus.SUSPENDED,
    ],
    leftDepartment: LeftDepartment.STILL_WORK,
    isLoadMore: true,
    isAlphabet: true,
    viewMode: true,
  });

  useEffect(() => {
    if (!staffInCharges || staffInCharges?.length === 0) return;
    const options: Array<any> = getOptionsByValues(staffInCharges);
    form.setFieldsValue({
      employees: options?.map((item) => item.value),
    });
    setInitEmployees(options);
    handleChangeModalProps({
      disabled: false,
    });
  }, [staffInCharges]);

  const handleFieldsChangeDebound = () => {
    const optionalFields = [];
    const isValid = checkValidateForm(form, optionalFields);
    handleChangeModalProps({
      disabled: !isValid,
    });
  };

  const handleFieldsChange = useCallback(
    debounce((e) => handleFieldsChangeDebound(), 200),
    [],
  );
  return {
    form,
    initEmployees,
    employeeSearchParams,
    setEmployeeSearchParams,
    handleFieldsChange,
  };
};
export default useAssignStaffInCharge;

import { FormInstance } from 'antd';
import { debounce } from 'lodash';
import { useCallback, useEffect, useState } from 'react';
import { useDispatch } from 'react-redux';

import { AppModalProps } from 'components/molecules/AppModalV3';
import { onGetDepartmentDetail } from 'redux/actions/Departments';
import { pageSize } from 'shared/constants/AppConst';
import { EmployeeStatus } from 'shared/constants/AppStatus';
import { SelectOptionProps } from 'types/object';
import { checkValidateForm } from 'utils/FormUtils';

const useDepartmentAddAndUpdate = (
  info: any,
  form: FormInstance,
  handleChangeModalProps: (props: AppModalProps) => void,
) => {
  const dispatch = useDispatch();
  const [positionDisabled, setPositionDisabled] = useState<boolean>(true);
  const [initEmployee, setInitEmployee] = useState<Array<SelectOptionProps>>();
  const [employeeSearchParams, setEmployeeSearchParams] = useState<{
    page: number;
    pageSize: number;
    status?: Array<EmployeeStatus>;
    isLoadMore?: boolean;
    isAlphabet?: boolean;
  }>({
    page: 1,
    pageSize: pageSize.LOAD_MORE,
    status: [
      EmployeeStatus.ACTIVE,
      EmployeeStatus.ON_LEAVE,
      EmployeeStatus.MATERNITY_LEAVE,
      EmployeeStatus.SUSPENDED,
    ],
    isLoadMore: true,
    isAlphabet: true,
  });
  const [loading, setLoading] = useState<boolean>(false);
  const [initPosition, setInitPosition] = useState<Array<SelectOptionProps>>();
  const [positionSearchParams, setPositionSearchParams] = useState<{
    page: number;
    pageSize: number;
    isLoadMore: boolean;
  }>({
    page: 1,
    pageSize: pageSize.LOAD_MORE,
    isLoadMore: true,
  });
  const optionalFields = ['description', 'employee', 'position'];
  const handleFieldsChange = useCallback(
    debounce((e) => {
      const isValid = checkValidateForm(form, optionalFields);
      handleChangeModalProps({
        disabled: !isValid,
      });
    }, 200),
    [],
  );
  const fetchDepartmentDetail = async (code: string) => {
    if (!code) return;
    setLoading(true);
    const res: any = await dispatch(onGetDepartmentDetail(code));
    setLoading(false);
    const { name, description, managerWorkSpace } = res;
    const employee = managerWorkSpace?.employee;
    const position = managerWorkSpace?.position;
    const employeeOption =
      employee?.code && employee?.name
        ? [{ value: employee.code, label: employee.name }]
        : [];
    setInitEmployee(employeeOption);
    const positionOption =
      position?.code && position?.name
        ? [{ value: position.code, label: position.name }]
        : [];
    setInitPosition(positionOption);
    setPositionDisabled(positionOption.length === 0);
    form.setFieldsValue({
      name: name,
      description: description,
      employee: employee?.code ?? undefined,
      position: position?.code ?? undefined,
    });
  };
  useEffect(() => {
    const { record } = info;
    if (record) {
      const code = record?.code;
      fetchDepartmentDetail(code);
    }
  }, [info]);

  const handleChangeEmployee = (e) => {
    setPositionDisabled(!e);
    form.setFieldsValue({
      position: undefined,
    });
  };
  return {
    handleFieldsChange,
    initEmployee,
    employeeSearchParams,
    initPosition,
    positionSearchParams,
    positionDisabled,
    handleChangeEmployee,
    loading,
  };
};
export default useDepartmentAddAndUpdate;

import { AppState } from '@auth0/auth0-react';
import { Form } from 'antd';
import { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';

import { onGetDepartments } from 'redux/actions/Departments';
import { onGetEmployeesOnWorkStatus } from 'redux/actions/Employees';
import { onGetRoles } from 'redux/actions/Roles';
import ObjectHelper from 'utils/ObjectHelper';

const usePropertyFilter = (
  handleChangeSearchParams: (params: any, resetRecord?: boolean) => void,
) => {
  const dispatch = useDispatch();
  const [form] = Form.useForm();
  const [isNotification, setIsNotification] = useState(false);
  const [departmentOptions, setDepartmentOptions] = useState<
    Array<{ label: string; value: string }>
  >([]);
  const [statusOptions, setStatusOptions] = useState<
    Array<{ label: string; value: string }>
  >([]);
  const [roleOptions, setRoleOptions] = useState<
    Array<{ label: string; value: string }>
  >([]);
  const { categories } = useSelector<AppState, AppState['category']>(
    ({ category }) => category,
  );
  const [openPop, setOpenPop] = useState(false);

  const initSearchParams = {
    searchText: '',
    status: [],
    positions: [],
    departments: [],
  };
  const [searchParams, setSearchParams] = useState<{
    searchText: string;
    status: string[];
    positions: string[];
    departments: string[];
  }>(initSearchParams);

  useEffect(() => {
    if (openPop) {
      form.setFieldsValue({
        searchText: searchParams?.searchText,
        status: searchParams?.status,
        positions: searchParams?.positions,
        departments: searchParams?.departments ?? undefined,
      });
    }
  }, [openPop]);

  useEffect(() => {
    const fetchDepartmentOptions = async () => {
      const searchParams = {
        page: 1,
        pageSize: 50,
        searchText: '',
      };
      const options: Array<{ label: string; value: string }> = [
        {
          label: 'Tất cả',
          value: '',
        },
      ];
      const res: any = await dispatch(onGetDepartments(searchParams));
      const elements = res?.elements || [];
      elements?.map((item) => {
        options.push({
          label: item?.name,
          value: item?.code,
        });
      });
      setDepartmentOptions(options);
    };

    const fetchRoleOptions = async () => {
      const searchParams = {
        page: 1,
        pageSize: 50,
        searchText: '',
      };
      const options: Array<{ label: string; value: string }> = [
        {
          label: 'Tất cả',
          value: '',
        },
      ];
      const res: any = await dispatch(onGetRoles(searchParams));
      const elements = res?.elements || [];
      elements?.map((item) => {
        options.push({
          label: item?.name,
          value: item?.code,
        });
      });
      setRoleOptions(options);
    };
    fetchRoleOptions();
    fetchDepartmentOptions();
  }, []);

  useEffect(() => {
    const fetchEmployeeStatus = async () => {
      const res: any = await dispatch(onGetEmployeesOnWorkStatus());
      const options: Array<{ label: string; value: string }> = [
        {
          label: 'Tất cả',
          value: '',
        },
      ];
      const statusRes: Array<any> = res || [];
      statusRes?.map((item) => {
        options.push({
          label: item?.name,
          value: item?.code,
        });
      });
      setStatusOptions(options);
    };
    fetchEmployeeStatus();
  }, [form]);

  const handleSearch = (e) => {
    const { searchText, status, positions, departments } =
      form.getFieldsValue();
    const searchParams = {
      page: 1,
      searchText: searchText ? searchText : '',
      status: status,
      positions: positions,
      departments: departments,
    };
    const isNotification = !ObjectHelper.isEmpty(form.getFieldsValue());
    setIsNotification(isNotification);
    setSearchParams(searchParams);
    handleChangeSearchParams(searchParams);
    setOpenPop(false);
  };
  const handleConfirmPop = (e) => {
    handleSearch(e);
  };

  const handleCancelPop = () => {
    form.resetFields();
    // setOpenPop(true);
  };
  return {
    isNotification,
    form,
    searchParams,
    handleSearch,
    openPop,
    setOpenPop,
    handleConfirmPop,
    handleCancelPop,
    roleOptions,
    statusOptions,
    departmentOptions,
  };
};
export default usePropertyFilter;

import { Form } from 'antd';
import { useEffect, useState } from 'react';
import { AppState } from '@auth0/auth0-react';
import { useDispatch, useSelector } from 'react-redux';

import { onGetRoles } from 'redux/actions/Roles';
import ObjectHelper from 'utils/ObjectHelper';
import { onGetEmployeesOnWorkStatus } from 'redux/actions/Employees';

const useDepartmentDetailFilter = (
  currentRecord: any,
  handleChangeSearchParams: (params: any) => void,
) => {
  const [form] = Form.useForm();
  const dispatch = useDispatch();
  const [isNotification, setIsNotification] = useState(false);
  const [openPop, setOpenPop] = useState(false);
  const { categories } = useSelector<AppState, AppState['category']>(
    ({ category }) => category,
  );

  const [statusOptions, setStatusOptions] = useState<
    Array<{ label: string; value: string }>
  >([]);
  const [roleOptions, setRoleOptions] = useState<
    Array<{ label: string; value: string }>
  >([]);

  const initial = {
    searchText: '',
    status: [],
    positions: [],
  };
  const [searchParams, setSearchParams] = useState<{
    searchText: string;
    status: string[];
    positions: string[];
  }>(initial);

  useEffect(() => {
    if (currentRecord) {
      form.resetFields();
      setIsNotification(false);
      setSearchParams(initial);
    }
  }, [currentRecord, form]);

  useEffect(() => {
    if (openPop) {
      form.setFieldsValue({
        searchText: searchParams?.searchText,
        status: searchParams?.status,
        positions: searchParams?.positions,
      });
    }
  }, [openPop]);

  useEffect(() => {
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

    const fetchEmployeeOnWork = async () => {
      const options: Array<{ label: string; value: string }> = [
        {
          label: 'Tất cả',
          value: '',
        },
      ];
      const res: any = await dispatch(onGetEmployeesOnWorkStatus());
      res?.map((item) => {
        options.push({
          label: item?.name,
          value: item?.code,
        });
      });
      setStatusOptions(options);
    };
    fetchRoleOptions();
    fetchEmployeeOnWork();
  }, []);

  const handleSearch = (e) => {
    const { searchText, status, positions } = form.getFieldsValue();
    const searchParams = {
      searchText: searchText,
      status: status,
      positions: positions,
    };
    setIsNotification(!ObjectHelper.isEmpty(searchParams));
    setSearchParams(searchParams);
    handleChangeSearchParams({
      ...searchParams,
      page: 1,
    });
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
  };
};
export default useDepartmentDetailFilter;

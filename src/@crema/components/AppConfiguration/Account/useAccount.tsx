import { useEffect, useState } from 'react';
import { useDispatch } from 'react-redux';
import { onGetAllShopCooperated } from 'redux/actions/Shops';
import { AppConfigType } from '../types';
import { Form } from 'antd';

const useAccount = (
  activeKey: AppConfigType,
  handleChangeSubmitData: (key: AppConfigType, data: any) => void,
  setSubmitDataDefault: (data: any) => void,
) => {
  const [form] = Form.useForm();
  const dispatch = useDispatch();
  const [loading, setLoading] = useState(false);
  const [userModeAccounts, setUserModeAccounts] = useState<any>([]);
  const [enterpriseModeAccounts, setEnterpriseModeAccounts] = useState<any>([]);

  const fetchAllShopCooperated = async () => {
    setLoading(true);
    const res: any = await dispatch(onGetAllShopCooperated());
    const userModeAccounts: Array<any> = res?.workspaceAccounts || [];
    const configLogin = res?.configLogin;

    setUserModeAccounts(userModeAccounts);
    setEnterpriseModeAccounts(enterpriseModeAccounts);
    form.setFieldsValue({
      isAutoLogin: configLogin,
    });
    setSubmitDataDefault((pre) => ({
      ...pre,
      account: {
        employeeDepartmentKey: configLogin,
        isAutoLogin: configLogin ? true : false,
      },
    }));
    handleChangeDefaultAccount(configLogin, configLogin ? true : false);
    setLoading(false);
  };
  useEffect(() => {
    if (activeKey === AppConfigType.ACCOUNT) {
      fetchAllShopCooperated();
    }
  }, [activeKey]);

  const handleChangeDefaultAccount = async (
    employeeDepartmentKey: string,
    isAutoLogin: boolean,
  ) => {
    const reqParams = {
      employeeDepartmentKey: employeeDepartmentKey,
      isAutoLogin: isAutoLogin,
    };
    handleChangeSubmitData(AppConfigType.ACCOUNT, reqParams);
  };
  return {
    form,
    loading,
    userModeAccounts,
    enterpriseModeAccounts,
    handleChangeDefaultAccount,
  };
};
export default useAccount;

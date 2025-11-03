import { Form } from 'antd';
import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { useDispatch, useSelector } from 'react-redux';

import './styles.scss';
import { AppState } from 'redux/store';
import { onLogout, onResetPassword, onVerifyEmail } from 'redux/actions/Auth';
import AppLoader from '@crema/components/AppLoader';
import { usePreRender } from '@crema/utility/PreRenderProvider';
import { SHOW_MESSAGE } from 'types/actions/Common.action';
import { loadState } from 'utils/LocalStore';
import { onDeleteDevice } from 'redux/actions/Notification';

import VerifyError from './VerifyError';
import VerifySuccess from './VerifySuccess';
import FormResetPassword from './FormResetPassword';

type PropsTypes = {
  token: string;
};
const ResetPasswordPage = (props: PropsTypes) => {
  const { token } = props;
  const { refreshToken } = useSelector<AppState, AppState['auth']>(
    ({ auth }) => auth,
  );
  const { isPreLoading } = usePreRender();
  const router = useRouter();
  const [isLoading, setIsLoading] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [form] = Form.useForm();
  const dispatch = useDispatch();
  const watchEmail = Form.useWatch('email', form);
  const watchPassword = Form.useWatch('password', form);
  const watchConfirm = Form.useWatch('confirm', form);
  const isFormValid =
    watchEmail?.trim() && watchPassword?.trim() && watchConfirm?.trim();
  const [infoUser, setInfoUser] = useState<any>(null);

  const [isVerifyError, setIsVerifyError] = useState(false);
  const [isFetching, setIsFetching] = useState(true);

  const stored: any = localStorage.getItem('infoAccount');
  useEffect(() => {
    if (stored) {
      const parsedData = JSON.parse(stored);
      setIsSuccess(parsedData?.isSuccess);
      setIsVerifyError(parsedData?.isVerifyError);
    }
  }, [stored]);

  const handleSubmit = async (value: any) => {
    if (!token) return;
    setIsLoading(true);
    const payload = {
      token: token,
      password: value?.password,
    };
    const res: any = await dispatch(onResetPassword(payload));
    if (res?.code === 200) {
      const dataToStore = {
        loginStep: 'RESET_PASSWORD',
        isSuccess: true,
      };
      localStorage.setItem('infoAccount', JSON.stringify(dataToStore));
      setIsSuccess(true);
    } else {
      const toastProps = {
        type: 'error',
        message: 'Thông báo',
        description: res?.message,
      };
      dispatch({ type: SHOW_MESSAGE, payload: toastProps });
    }
    setIsLoading(false);
  };

  const handleLogin = async () => {
    const fcmToken = loadState('fcmToken');
    const reqParams = {
      deviceToken: fcmToken,
      platform: 'web',
    };
    await onDeleteDevice(reqParams);
    await dispatch(onLogout(refreshToken));
    router.push('/');
    localStorage.removeItem('infoAccount');
  };

  const renderContent = () => {
    if (isVerifyError) {
      return <VerifyError handleLogin={handleLogin} />;
    }
    if (isSuccess) {
      return <VerifySuccess handleLogin={handleLogin} />;
    } else {
      return (
        <FormResetPassword
          form={form}
          isLoading={isLoading}
          isFormValid={isFormValid}
          handleSubmit={handleSubmit}
        />
      );
    }
  };

  useEffect(() => {
    const fetchUserByToken = async () => {
      if (!token) return;
      const params = {
        token: token,
      };
      const res: any = await dispatch(onVerifyEmail(params));
      setInfoUser(res);
      if (!res?.isValidToken) {
        const dataToStore = {
          loginStep: 'EMAIL_VERIFICATION_RESET',
          isVerifyError: true,
        };
        localStorage.setItem('infoAccount', JSON.stringify(dataToStore));
        setIsVerifyError(true);
      } else {
        const dataToStore = {
          loginStep: 'EMAIL_VERIFICATION_RESET',
          isVerifyError: false,
        };
        localStorage.setItem('infoAccount', JSON.stringify(dataToStore));
        setIsVerifyError(false);
      }

      setIsFetching(false);
    };
    fetchUserByToken();
  }, [token]);

  useEffect(() => {
    form.setFieldsValue({
      email: infoUser?.fields?.email,
    });
  }, [infoUser, form]);

  if (isPreLoading) return <AppLoader />;

  return (
    <>
      {isFetching ? (
        <AppLoader />
      ) : (
        <div
          className="login register"
          style={{ maxWidth: '440px', width: '100%' }}
        >
          {renderContent()}
        </div>
      )}
    </>
  );
};
export default ResetPasswordPage;

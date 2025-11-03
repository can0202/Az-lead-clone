import { useEffect } from 'react';
import { notification } from 'antd';
import { EToastType } from './interface';
import { useDispatch, useSelector } from 'react-redux';
import { AppState } from '@auth0/auth0-react';
import { CLEAN_APP_STATE } from 'types/actions/Common.action';
import { RiCheckboxCircleFill, RiErrorWarningFill } from 'react-icons/ri';
import successIcon from 'assets/icon/SuccessCircle.svg';
import errorIcon from 'assets/icon/ErrorCircle.svg';
import Image from 'next/image';

const AppToast = () => {
  const dispatch = useDispatch();
  const { toastProps } = useSelector<AppState, AppState['app']>(
    ({ app }) => app,
  );
  useEffect(() => {
    if (toastProps) {
      if (Object.keys(toastProps).length > 0) {
        switch (toastProps.type) {
          case EToastType.SUCCESS:
            notification.success({
              message: toastProps.message,
              description: toastProps.description ? toastProps.description : '',
              icon: <Image src={successIcon} alt="" />,
              className: 'bg-success',
            });
            dispatch({ type: CLEAN_APP_STATE });
            break;
          case EToastType.ERROR:
            notification.error({
              message: toastProps.message,
              description: toastProps.description ? toastProps.description : '',
              icon: <Image src={errorIcon} alt="" />,
              className: 'bg-error',
            });
            dispatch({ type: CLEAN_APP_STATE });
            break;

          default:
            dispatch({ type: CLEAN_APP_STATE });
            break;
        }
      }
    }
  }, [toastProps]);

  return <></>;
};
export default AppToast;

import { Image } from 'antd';
import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';

import VerifySuccess from 'assets/email-verify/verify-success.svg';
import VerifyFail from 'assets/email-verify/verify-fail.svg';
import { onRequestVerifyEmployeeEmail } from 'redux/actions/Email';
import AppButton from 'components/atoms/AppButton';
import AppLoader from '@crema/components/AppLoader';
import './styles.scss';

type PropsTypes = {
  token: string;
};
const EmailVerify = (props: PropsTypes) => {
  const { token } = props;
  const router = useRouter();
  const [verifying, setVerifying] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  const handleVerifyEmploeeEmail = async () => {
    setVerifying(true);
    const res = await onRequestVerifyEmployeeEmail(token);
    setIsSuccess(res ? true : false);
    setTimeout(() => {
      setVerifying(false);
    }, 300);
  };

  useEffect(() => {
    handleVerifyEmploeeEmail();
  }, [token]);

  const handleLogin = async () => {
    const url = isSuccess ? '/' : '/register';
    router.push(url);
  };

  if (verifying) return <AppLoader />;
  return (
    <div className="verify-email">
      <Image
        src={isSuccess ? VerifySuccess.src : VerifyFail.src}
        preview={false}
        alt="verify email"
        style={{ width: '230px' }}
      />
      {isSuccess ? (
        <div className="verify-email__content">
          <h4>Xác minh email thành công</h4>
          <span>Trân trọng cảm ơn bạn đã sử dụng dịch vụ tại Prohouzing.</span>
        </div>
      ) : (
        <div className="verify-email__content">
          <h4>Xác minh email thất bại</h4>
          <span>Liên kết xác minh không hợp lệ hoặc đã hết hạn.</span>
        </div>
      )}
      <AppButton type="primary" onClick={handleLogin}>
        {isSuccess ? 'Đăng nhập' : 'Đăng ký'}
      </AppButton>
    </div>
  );
};
export default EmailVerify;

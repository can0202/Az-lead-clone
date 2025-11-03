import { Flex, Space, Typography } from 'antd';
import Image from 'next/image';
import { useSelector } from 'react-redux';
import { AppState } from '@auth0/auth0-react';
import { useRouter } from 'next/navigation';

import AppText from 'components/atoms/AppText';
import WaitingLogo from 'assets/kyc/waiting-logo.svg';
import DeniedLogo from 'assets/kyc/denied-logo.svg';
import AppButton from 'components/atoms/AppButton';
import IntlMessages from '@crema/utility/IntlMessages';
import { usePreRenderActions } from '@crema/utility/PreRenderProvider';
import { EmployeeStatus } from 'shared/constants/AppStatus';

import RegisterInfo from './RegisterInfo';
import styles from './index.module.scss';
import ErrroInfo from './ErrorInfo';
import { IKYCSteps, KYCSteps } from '..';

type IStatus = 'waiting' | 'denied';
type StatusDetails = {
  text: string;
  image: any;
};
const statusText: Record<IStatus, StatusDetails> = {
  waiting: {
    text: 'Chờ phê duyệt',
    image: WaitingLogo.src,
  },
  denied: {
    text: 'Bị từ chối',
    image: DeniedLogo.src,
  },
};
type Props = {
  setStep: React.Dispatch<React.SetStateAction<IKYCSteps>>;
};

const ApprovalStatus = (props: Props) => {
  const router = useRouter();
  const { setStep } = props;
  const { currentUser } = useSelector<AppState, AppState['auth']>(
    ({ auth }) => auth,
  );

  const { logout } = usePreRenderActions();
  const status: IStatus =
    currentUser?.employeeStatus?.code === EmployeeStatus.PENDING_APPROVAL
      ? 'waiting'
      : 'denied';
  const metadata = currentUser?.employeeStatus?.metadata;

  const handleBack = () => {
    logout();
    router.push('/');
  };

  return (
    <Space
      direction="vertical"
      size={24}
      className={styles.approval_status_container}
    >
      <div className={styles.approval_status_content}>
        <div className={styles.title_wrapper}>
          <Typography.Title level={3}>
            {statusText[status].text}
          </Typography.Title>
          <AppText type="secondary">
            {status === 'waiting' ? (
              <>
                Thông tin đăng ký xác thực tài khoản của bạn đang chờ phê duyệt.
              </>
            ) : (
              <>Yêu cầu đăng ký xác thực tài khoản của bạn bị từ chối</>
            )}
          </AppText>
        </div>
        <Image
          className={styles.approval_status_image}
          src={statusText[status].image}
          alt="waiting"
          width={280}
          height={224}
        />
        {status == 'denied' && <ErrroInfo error={metadata} />}
        <RegisterInfo />
      </div>
      <Flex justify="center" gap={16}>
        {status === 'waiting' ? (
          <AppButton
            type="primary"
            size="large"
            style={{ width: 'auto' }}
            onClick={handleBack}
          >
            <IntlMessages id="common.backToSingin" />
          </AppButton>
        ) : (
          <>
            <AppButton
              type="default"
              size="large"
              style={{ width: 'auto' }}
              onClick={handleBack}
            >
              <IntlMessages id="common.logout" />
            </AppButton>
            <AppButton
              type="primary"
              size="large"
              style={{ width: 'auto' }}
              onClick={() => setStep(KYCSteps.VERIFY)}
            >
              <IntlMessages id="common.verifyAgain" />
            </AppButton>
          </>
        )}
      </Flex>
    </Space>
  );
};

export default ApprovalStatus;

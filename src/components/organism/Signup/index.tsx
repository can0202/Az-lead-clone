import { AppState } from '@auth0/auth0-react';
import { useDispatch, useSelector } from 'react-redux';
import { useEffect, useState } from 'react';

import { ISignupStep, SignupSteps } from 'types/models/Signup';
import { decryptAES } from 'utils/Package';
import { onSetSignupEmail } from 'redux/actions/Singup';
import { usePreRender } from '@crema/utility/PreRenderProvider';
import AppLoader from '@crema/components/AppLoader';
import { EmployeeStatus } from 'shared/constants/AppStatus';

import VerifyEmail from './VerifyEmail';
import EnterEmail from './EnterEmail';
import FirstSignin from '../Home/Signin/FirstSignin';
import SettingPassword from './SettingPassword';
import KYC from '../KYC';
import SignContract from '../SignContract';
import SelectBoard from '../Home/SelectBoard';

const SignUp = () => {
  const { configurations } = useSelector<AppState, AppState['category']>(
    ({ category }) => category,
  );
  const { workspaces, currentUser, roles, authUserInfo } = useSelector<
    AppState,
    AppState['auth']
  >(({ auth }) => auth);
  const featuresCRMConfig = configurations?.featuresCRMConfig;
  const [currentStep, setCurrentStep] = useState<ISignupStep>();
  const dispatch = useDispatch();
  useEffect(() => {
    const state = window.location.search.split('state=')[1];
    if (state) {
      const email = decryptAES(state);
      dispatch(onSetSignupEmail(email));
    }
  }, []);

  const getStep = () => {
    if (authUserInfo && authUserInfo.isShowSetupPassword) {
      return SignupSteps.SETTING_PASSWORD;
    }
    if (authUserInfo && !authUserInfo.emailVerified) {
      return SignupSteps.VERIFY_EMAIL;
    }
    if (authUserInfo && (workspaces?.length > 1 || roles?.length > 1)) {
      return SignupSteps.CHOOSE_WORKSPACE;
    }
    const isFirstTimeLogin =
      currentUser?.currentLoginUser?.isFirstTimeLogin &&
      featuresCRMConfig?.requireAccountInfoOnFirstLogin;
    if (isFirstTimeLogin) {
      return SignupSteps.FIRST_SIGNIN;
    }
    if (
      currentUser &&
      currentUser?.isOnKyc &&
      (currentUser?.employeeStatus?.code === EmployeeStatus.NOT_VERIFIED ||
        currentUser?.employeeStatus?.code ===
          EmployeeStatus.REJECTED_VERIFICATION ||
        currentUser?.employeeStatus?.code === EmployeeStatus.PENDING_APPROVAL)
    ) {
      return SignupSteps.KYC;
    }
    if (
      currentUser &&
      currentUser?.isOnSignature &&
      currentUser?.employeeStatus?.code === EmployeeStatus.NOT_SIGNED
    ) {
      return SignupSteps.SIGNATURE;
    }
    return SignupSteps.ENTER_EMAIL;
  };

  useEffect(() => {
    setCurrentStep(getStep());
  }, [authUserInfo, currentUser, workspaces, roles, authUserInfo]);

  const renderContent = () => {
    switch (currentStep) {
      case SignupSteps.VERIFY_EMAIL: {
        return <VerifyEmail />;
      }
      case SignupSteps.ENTER_EMAIL:
        return <EnterEmail />;
      case SignupSteps.FIRST_SIGNIN:
        return <FirstSignin />;
      case SignupSteps.CHOOSE_WORKSPACE:
        return <SelectBoard />;
      case SignupSteps.SETTING_PASSWORD:
        return <SettingPassword />;
      case SignupSteps.KYC:
        return <KYC />;
      case SignupSteps.SIGNATURE:
        return <SignContract />;
      default:
        return <></>;
    }
  };
  const { isPreLoading } = usePreRender();
  if (isPreLoading) return <AppLoader />;
  return <div>{renderContent()}</div>;
};

export default SignUp;

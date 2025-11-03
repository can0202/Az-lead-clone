'use client';
import React, { useEffect, useState } from 'react';
import { useSelector } from 'react-redux';

import { AppState } from 'redux/store';
import { SigninSteps, ISigninStep } from 'types/models/Signin';
import SettingPassword from 'components/organism/Signup/SettingPassword';
import KYC from 'components/organism/KYC';
import SignContract from 'components/organism/SignContract';
import { EmployeeStatus } from 'shared/constants/AppStatus';

import EnterEmail from './EnterEmail';
import FirstSignin from './FirstSignin';
import SelectBoard from '../SelectBoard';

const Signin = () => {
  const { configurations } = useSelector<AppState, AppState['category']>(
    ({ category }) => category,
  );

  const { workspaces, currentUser, roles, authUserInfo, xcrmtoken } =
    useSelector<AppState, AppState['auth']>(({ auth }) => auth);
  const [currentStep, setCurrentStep] = useState<ISigninStep>();

  const featuresCRMConfig = configurations?.featuresCRMConfig;
  const getStep = () => {
    if (authUserInfo && authUserInfo.isShowSetupPassword) {
      return SigninSteps.SETTING_PASSWORD;
    }

    if (
      !xcrmtoken &&
      authUserInfo &&
      (workspaces?.length > 1 || roles?.length > 1)
    ) {
      return SigninSteps.CHOOSE_WORKSPACE;
    }

    if ((!currentUser && authUserInfo) || !authUserInfo) {
      return SigninSteps.ENTER_EMAIL;
    }

    const isFirstTimeLogin =
      currentUser?.currentLoginUser?.isFirstTimeLogin &&
      featuresCRMConfig?.requireAccountInfoOnFirstLogin;

    if (currentUser && isFirstTimeLogin) {
      return SigninSteps.FIRST_SIGNIN;
    }

    if (
      currentUser &&
      currentUser?.isOnKyc &&
      (currentUser?.employeeStatus?.code === EmployeeStatus.NOT_VERIFIED ||
        currentUser?.employeeStatus?.code ===
          EmployeeStatus.REJECTED_VERIFICATION ||
        currentUser?.employeeStatus?.code === EmployeeStatus.PENDING_APPROVAL)
    ) {
      return SigninSteps.KYC;
    }
    if (
      currentUser &&
      currentUser?.isOnSignature &&
      currentUser?.employeeStatus?.code === EmployeeStatus.NOT_SIGNED
    ) {
      return SigninSteps.SIGNATURE;
    }

    return null;
  };

  useEffect(() => {
    setCurrentStep(getStep());
  }, [currentUser, workspaces, roles, authUserInfo]);

  const renderContent = () => {
    switch (currentStep) {
      case SigninSteps.FIRST_SIGNIN:
        return <FirstSignin />;
      case SigninSteps.CHOOSE_WORKSPACE:
        return <SelectBoard />;
      case SigninSteps.ENTER_EMAIL:
        return <EnterEmail />;
      case SigninSteps.SETTING_PASSWORD:
        return <SettingPassword />;
      case SigninSteps.KYC:
        return <KYC />;
      case SigninSteps.SIGNATURE:
        return <SignContract />;
      default:
        return <></>;
    }
  };

  return <div>{renderContent()}</div>;
};

export default Signin;

'use client';

import React, { useEffect, useMemo } from 'react';
import { useSelector } from 'react-redux';
import { useRouter, useSearchParams, usePathname } from 'next/navigation';
import { AppState } from '@auth0/auth0-react';

import { AuthLayout } from 'layouts';
import { usePreRender } from '@crema/utility/PreRenderProvider';
import { useValidUser } from '@crema/utility/ValidUserProvider';
import { initialUrl } from 'shared/constants/AppConst';
import AppLoader from '@crema/components/AppLoader';

export default function HomeLayout({ children }: any) {
  const { currentUser, xcrmtoken, authUserInfo } = useSelector<
    AppState,
    AppState['auth']
  >(({ auth }) => auth);
  const { configurations } = useSelector<AppState, AppState['category']>(
    ({ category }) => category,
  );

  const featuresCRMConfig = configurations?.featuresCRMConfig;
  const router = useRouter();
  const { isPreLoading } = usePreRender();
  const { validUserLoading } = useValidUser();
  const searchParams = useSearchParams();
  const pathname = usePathname();

  const redirectTo = searchParams.get('redirectTo') || initialUrl;
  const queryParams = searchParams.toString();
  const hasParamP = searchParams.has('p');

  const isActive = useMemo(
    () => currentUser?.employeeStatus?.metadata === 'onWorkStatus',
    [currentUser],
  );

  const isFirstTimeLogin = useMemo(
    () =>
      currentUser?.currentLoginUser?.isFirstTimeLogin &&
      featuresCRMConfig?.requireAccountInfoOnFirstLogin,
    [currentUser, featuresCRMConfig],
  );

  const isShowSetupPassword = useMemo(
    () => authUserInfo?.isShowSetupPassword,
    [authUserInfo],
  );

  useEffect(() => {
    if (
      currentUser &&
      xcrmtoken &&
      isActive &&
      !isFirstTimeLogin &&
      !isShowSetupPassword
    ) {
      const params = new URLSearchParams(queryParams);
      if (hasParamP) params.set('redirectTo', pathname);

      router.push(`${redirectTo}?${params.toString()}`);
    }
  }, [
    currentUser,
    xcrmtoken,
    router,
    isActive,
    isFirstTimeLogin,
    isShowSetupPassword,
  ]);

  return (
    <AuthLayout>
      {isPreLoading || validUserLoading ? <AppLoader /> : children}
    </AuthLayout>
  );
}

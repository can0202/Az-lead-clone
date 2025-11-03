'use client';

import React, { useEffect, useMemo } from 'react';
import { useRouter, useSearchParams, usePathname } from 'next/navigation';
import { useSelector } from 'react-redux';
import { AppState } from '@auth0/auth0-react';

import { useSidebarActionsContext } from '@crema/context/AppContextProvider/SidebarContextProvider';
import {
  useLayoutActionsContext,
  useLayoutContext,
} from '@crema/context/AppContextProvider/LayoutContextProvider';
import routesConfig from '@crema/core/AppRoutes/routeConfig';
import 'slick-carousel/slick/slick.css';
import 'slick-carousel/slick/slick-theme.css';
import 'react-quill/dist/quill.snow.css';
import AppLoader from '@crema/components/AppLoader';
import { usePreRender } from '@crema/utility/PreRenderProvider';
import { useValidUser } from '@crema/utility/ValidUserProvider';
import InvalidUser from 'modules/errorPages/InvalidUser';
import SwitchMode from 'modules/switchMode';
import { Layouts } from '@crema/components/AppLayout';

export default function RootLayout({ children }: any) {
  const { navStyle } = useLayoutContext();
  const AppLayout = Layouts[navStyle];
  const { updateNavStyle } = useLayoutActionsContext();
  const { updateMenuStyle, setSidebarBgImage } = useSidebarActionsContext();

  const searchParams = useSearchParams();
  const pathname = usePathname();
  const router = useRouter();

  const { xcrmtoken, isAuthenticated, currentUser } = useSelector<
    AppState,
    AppState['auth']
  >(({ auth }) => auth);
  const { configurations } = useSelector<AppState, AppState['category']>(
    ({ category }) => category,
  );
  const featuresCRMConfig = configurations?.featuresCRMConfig;
  const { isPreLoading, isSwitchMode } = usePreRender();
  const { isValidUser, validUserLoading } = useValidUser();

  const layout = searchParams.get('layout');
  const menuStyle = searchParams.get('menuStyle');
  const sidebarImage = searchParams.get('sidebarImage');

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

  const redirectToParams = useMemo(() => {
    const params = new URLSearchParams(searchParams.toString());
    if (searchParams.has('p')) params.set('redirectTo', pathname);
    return params.toString() ? `?${params.toString()}` : '';
  }, [searchParams, pathname]);

  useEffect(() => {
    if (!xcrmtoken || isFirstTimeLogin || !isActive) {
      router.push('/' + redirectToParams);
    }
  }, [xcrmtoken, isFirstTimeLogin, isActive, router, redirectToParams]);

  useEffect(() => {
    if (layout) updateNavStyle(layout);
    if (menuStyle) updateMenuStyle(menuStyle);
    if (sidebarImage) setSidebarBgImage(true);
  }, [
    layout,
    menuStyle,
    sidebarImage,
    updateNavStyle,
    updateMenuStyle,
    setSidebarBgImage,
  ]);

  if (isSwitchMode) return <SwitchMode />;
  if (!isAuthenticated || isPreLoading || validUserLoading)
    return <AppLoader />;
  if (!isValidUser && !validUserLoading) return <InvalidUser />;

  return <AppLayout routesConfig={routesConfig}>{children}</AppLayout>;
}

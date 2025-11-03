import React from 'react';
import UserInfo from '../components/UserInfo';
import clsx from 'clsx';
import AppVerticalMenu from '../components/AppVerticalNav';
import {
  StyledAppMainSidebar,
  StyledAppSidebarScrollbar,
} from './index.styled';
import { useSidebarContext } from '@crema/context/AppContextProvider/SidebarContextProvider';
import { RouterConfigData } from '@crema/types/models/Apps';
import AppLogo from '../components/AppLogo';
import useResize from 'hook/useResize';
import useViewportHeight from 'hook/useViewportHeight';

type AppSidebarProps = {
  routesConfig: RouterConfigData[];
  isCollapsed: boolean;
};

const AppSidebar: React.FC<AppSidebarProps> = ({
  isCollapsed,
  routesConfig,
}) => {
  const { allowSidebarBgImage } = useSidebarContext();
  const isMobile = useResize(767);
  const viewport = useViewportHeight();

  return (
    <StyledAppMainSidebar
      className={clsx({
        'sidebar-img-background': allowSidebarBgImage,
      })}
      collapsible
      breakpoint="xl"
      collapsed={isCollapsed}
    >
      <AppLogo isCollapsed={isCollapsed} />
      {/* <UserInfo hasColor /> */}
      <StyledAppSidebarScrollbar
        scrollToTop={false}
        style={{ height: `${viewport - 100}px` }}
      >
        <AppVerticalMenu routesConfig={routesConfig} />
      </StyledAppSidebarScrollbar>
    </StyledAppMainSidebar>
  );
};

export default AppSidebar;

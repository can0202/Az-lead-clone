import React from 'react';
import { Layout } from 'antd';
import { ThemeMode } from '@crema/constants/AppEnums';
import { useThemeContext } from '@crema/context/AppContextProvider/ThemeContextProvider';
import { useSidebarContext } from '@crema/context/AppContextProvider/SidebarContextProvider';

const { Sider } = Layout;

type Props = {
  children: React.ReactNode;
  className?: string;
  collapsed?: any;
  [key: string]: any;
};
const MainSidebar: React.FC<Props> = ({
  children,
  className,
  collapsed = false,
  ...props
}) => {
  const { themeMode } = useThemeContext();
  const { sidebarColorSet, allowSidebarBgImage, sidebarBgImageId } =
    useSidebarContext();

  return (
    <Sider
      theme={themeMode === ThemeMode.LIGHT ? ThemeMode.LIGHT : ThemeMode.DARK}
      breakpoint="lg"
      className={className}
      style={{
        background: 'rgba(18, 17, 17, 0.30)',
        backdropFilter: 'blur(16px)',

        // background: sidebarColorSet.sidebarBgColor,
        // color: sidebarColorSet.sidebarTextColor,
        // backgroundImage: allowSidebarBgImage
        //   ? `url(/assets/images/sidebar/images/${sidebarBgImageId}.png)`
        //   : '',
      }}
      collapsed={collapsed}
      {...props}
    >
      {children}
    </Sider>
  );
};

export default MainSidebar;

import React from 'react';
import { StyledAppLogo } from './index.styled';
// import LogoFull from 'assets/logo/logo-full.svg';
import LogoFull from 'assets/logo/logo_prohouzing.svg';
import Logo from 'assets/logo/favicon.svg';
// import Logo from 'assets/logo/logo.svg';

import { Image } from 'antd';
import { useRouter } from 'next/navigation';
import { initialUrl } from 'shared/constants/AppConst';

type AppLogoProps = {
  hasSidebarColor?: boolean;
  isCollapsed?: boolean;
};
const AppLogo: React.FC<AppLogoProps> = ({ hasSidebarColor, isCollapsed }) => {
  const router = useRouter();
  return (
    <StyledAppLogo>
      <Image
        alt="logo"
        style={{ cursor: 'pointer' }}
        src={isCollapsed ? Logo.src : LogoFull.src}
        width={isCollapsed ? 40 : 'auto'}
        height={isCollapsed ? 40 : 44}
        loading="lazy"
        preview={false}
        onClick={(e) => {
          router.push(initialUrl);
        }}
      />
    </StyledAppLogo>
  );
};

export default AppLogo;

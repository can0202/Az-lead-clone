import React from 'react';
import IntlMessages from '@crema/utility/IntlMessages';
import {
  useSidebarActionsContext,
  useSidebarContext,
} from '@crema/context/AppContextProvider/SidebarContextProvider';
import { StyledCustomizedItem } from '../../index.styled';
import { SidebarData } from '@crema/constants/defaultConfig';

type Props = {
  sidebarColors: SidebarData;
};
const NavMenuStyle = () => {
  const { menuStyle } = useSidebarContext();

  const { updateMenuStyle } = useSidebarActionsContext();
  const onMenuStyleChange = (menuStyle: string) => {
    updateMenuStyle(menuStyle);
  };

  return (
    <StyledCustomizedItem>
      <h3>
        <IntlMessages id="customizer.sidebarSettings" />
      </h3>
      <StyledCustomizedItem>
        <h4>
          <IntlMessages id="customizer.menuStyle" />
        </h4>
      </StyledCustomizedItem>
    </StyledCustomizedItem>
  );
};

export default NavMenuStyle;

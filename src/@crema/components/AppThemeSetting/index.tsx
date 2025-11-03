import React, { useState } from 'react';
import clsx from 'clsx';
import IntlMessages from '@crema/utility/IntlMessages';
import { CheckOutlined } from '@ant-design/icons';
import { LayoutDirection, LayoutType } from '@crema/constants/AppEnums';
import AppScrollbar from '../AppScrollbar';
import { FiSettings } from 'react-icons/fi';
import { MdColorLens } from 'react-icons/md';
import {
  useLayoutActionsContext,
  useLayoutContext,
} from '@crema/context/AppContextProvider/LayoutContextProvider';
import SidebarSettings from './SidebarSettings';
import ThemeColors from './ThemeColors';
import {
  StyledCustomizedHeader,
  StyledCustomizedItem,
  StyledCustomizedMain,
  StyledCustomizeDrawer,
  StyledCustomizedSwitch,
  StyledCustomizedSwitchView,
  StyledCustomizeNavOption,
  StyledCustomizeNavOptionContent,
  StyledCustomizeNavOptionItem,
  StyledCustomizeNavOptionRightIcon,
  StyledCustomizerButton,
  StyledCustomizerOption,
} from './index.styled';
import AppGrid from '../AppGrid';
import MenuColorCell from './SidebarSettings/MenuColorCell';
import Image from 'next/image';
import ThemeModes from '@crema/components/AppThemeSetting/ThemeModes';
import ThemeBackground from './ThemeBackground';

const AppThemeSetting = () => {
  const [open, setCustomizerStatus] = useState(false);
  const [isColorSettingOpen, setColorSettingOpen] = useState(false);

  const {
    navStyle,
    direction,
    // footerType,
    footer,
    layoutType,
  } = useLayoutContext();

  const { setFooter, updateDirection, updateNavStyle, updateLayoutType } =
    useLayoutActionsContext();

  const onLayoutChange = (layoutType: string) => {
    updateLayoutType(layoutType);
  };
  const onNavStyleChange = (navStyle: string) => {
    updateNavStyle(navStyle);
  };

  const onChangeRtlSetting = (checked: boolean) => {
    updateDirection(checked ? LayoutDirection.RTL : LayoutDirection.LTR);
  };

  return (
    <StyledCustomizerOption>
      {/* <StyledCustomizerButton onClick={() => setCustomizerStatus(!open)}>
        <FiSettings className='ant-spin-dot-spin' style={{ fontSize: 20 }} />
      </StyledCustomizerButton> */}
      {/* <StyledCustomizerButton
        onClick={() => setColorSettingOpen(!isColorSettingOpen)}
      >
        <MdColorLens style={{ fontSize: 20 }} />
      </StyledCustomizerButton> */}
      <StyledCustomizeDrawer
        closable={false}
        title={
          <StyledCustomizedHeader>
            <h3>
              <IntlMessages id="customizer.customiseTheme" />
            </h3>
            <p>
              <IntlMessages id="customizer.customiseText" />
            </p>
          </StyledCustomizedHeader>
        }
        placement={direction === 'ltr' ? 'right' : 'left'}
        className={clsx({
          boxedDrawer: layoutType === LayoutType.BOXED,
        })}
        open={open}
        onClose={() => setCustomizerStatus(false)}
      >
        <AppScrollbar>
          <StyledCustomizedMain>
            <SidebarSettings />

            <StyledCustomizedItem>
              <StyledCustomizedSwitchView>
                <h4>
                  <IntlMessages id="customizer.rtlSupport" />
                </h4>
                <StyledCustomizedSwitch
                  checked={direction === LayoutDirection.RTL}
                  onChange={onChangeRtlSetting}
                />
              </StyledCustomizedSwitchView>
            </StyledCustomizedItem>

            <StyledCustomizedItem>
              <h4>
                <IntlMessages id="customizer.navigationStyles" />
              </h4>
            </StyledCustomizedItem>

            <StyledCustomizedItem>
              <h4>
                <IntlMessages id="customizer.layoutTypes" />
              </h4>
            </StyledCustomizedItem>

            <StyledCustomizedItem>
              <StyledCustomizedSwitchView>
                <h4>Footer</h4>
                <StyledCustomizedSwitch
                  checked={footer}
                  onChange={(value) => setFooter(value)}
                />
              </StyledCustomizedSwitchView>
            </StyledCustomizedItem>
          </StyledCustomizedMain>
        </AppScrollbar>
      </StyledCustomizeDrawer>

      <StyledCustomizeDrawer
        closable={false}
        title={
          <StyledCustomizedHeader>
            <h3>Cấu hình giao diện</h3>
          </StyledCustomizedHeader>
        }
        placement={direction === 'ltr' ? 'right' : 'left'}
        className={clsx({
          boxedDrawer: layoutType === LayoutType.BOXED,
        })}
        open={isColorSettingOpen}
        onClose={() => setColorSettingOpen(false)}
      >
        <AppScrollbar>
          {/* <StyledCustomizedMain>
            <StyledCustomizedItem>
              <ThemeModes />
            </StyledCustomizedItem>
            <StyledCustomizedItem>
              <ThemeColors />
            </StyledCustomizedItem>
          </StyledCustomizedMain> */}
          <StyledCustomizedItem>
            <ThemeColors />
          </StyledCustomizedItem>
          <StyledCustomizedItem>
            <ThemeBackground />
          </StyledCustomizedItem>
        </AppScrollbar>
      </StyledCustomizeDrawer>
    </StyledCustomizerOption>
  );
};

export default AppThemeSetting;

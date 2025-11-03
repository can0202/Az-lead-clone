import React, { memo } from 'react';
import { Dropdown, DropdownProps } from 'antd';
import type { MenuProps } from 'antd';

import styles from './style.module.scss';

export type AppDropDownProps = {
  children?: React.ReactNode;
  trigger?: 'click' | 'hover' | 'contextMenu' | 'contextMenu';
  placement?:
    | 'top'
    | 'bottom'
    | 'bottomRight'
    | 'bottomLeft'
    | 'topLeft'
    | 'topRight';
  menu?: React.ReactNode;
  disabled?: boolean;
  styleMenu?: React.CSSProperties;
  styleItemMenu?: React.CSSProperties;
};

const AppDropDown = (props: AppDropDownProps & DropdownProps) => {
  const {
    children,
    trigger = 'click',
    placement = 'bottomLeft',
    menu,
    disabled = false,
    styleMenu,
    styleItemMenu,
  } = props;

  const items: MenuProps['items'] = [
    {
      key: '1',
      label: menu,
    },
  ];

  return (
    <Dropdown
      {...props}
      trigger={[trigger]}
      placement={placement}
      className={styles.app_drop_down}
      menu={{
        items,
        style: { ...styleMenu },
      }}
      disabled={disabled}
    >
      {children}
    </Dropdown>
  );
};

export default AppDropDown;

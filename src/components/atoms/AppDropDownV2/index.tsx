import React, { memo } from 'react';
import { Dropdown, DropdownProps } from 'antd';

import styles from './style.module.scss';

const AppDropDownV2 = (props: DropdownProps) => {
  return <Dropdown {...props} className={styles.app_drop_down} />;
};

export default AppDropDownV2;

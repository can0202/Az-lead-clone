import React from 'react';
import { Checkbox } from 'antd';
import { CheckboxProps } from 'antd/lib';
import clsx from 'clsx';

import styles from './style.module.scss';

type AppCheckboxProps = CheckboxProps & {
  label?: string | React.ReactNode;
};

const AppCheckbox: React.FC<AppCheckboxProps> = (props: AppCheckboxProps) => {
  const { label } = props;
  return (
    <span className={styles.app_checkbox_container}>
      <Checkbox
        {...props}
        className={clsx(styles.app_checkbox, props.className)}
      />
    </span>
  );
};

export default AppCheckbox;

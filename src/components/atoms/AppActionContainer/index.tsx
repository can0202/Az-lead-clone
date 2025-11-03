import React from 'react';
import clsx from 'clsx';

import AppControlAction from '../AppControlAction';
import styles from './index.module.scss';
// import {AppControlActionProps} from './interface';
type AppActionContainerProps = {
  variant: string;
  disabled?: boolean;
  onClick?: () => void;
};

const AppActionContainer = (props: AppActionContainerProps) => {
  const { variant, disabled, onClick } = props;
  return (
    <span
      className={clsx(styles.action_container, {
        [styles.disabled]: disabled,
      })}
      onClick={onClick}
    >
      <AppControlAction variant={variant} />
    </span>
  );
};

export default AppActionContainer;

import { Drawer } from 'antd';
import { DrawerProps } from 'antd/lib';
import React from 'react';
import clsx from 'clsx';

import AppButton from 'components/atoms/AppButton';
import IntlMessages from '@crema/utility/IntlMessages';

import styles from './index.module.scss';

export type AppDrawerProps = {
  drawerOpen?: boolean;
  setDrawerOpen?: (open: boolean) => void;
  onCloseble?: () => void;
} & DrawerProps;

const AppDrawer = (props: AppDrawerProps) => {
  const { drawerOpen, setDrawerOpen, children, onClose, onCloseble } = props;

  const handleClose = (e) => {
    onClose?.(e);
    setDrawerOpen(false);
    onCloseble?.();
  };
  return (
    <Drawer
      footer={
        <AppButton type="primary" onClick={handleClose}>
          <IntlMessages id="common.close" />
        </AppButton>
      }
      destroyOnClose
      {...props}
      className={clsx(styles.drawer, props.className)}
      onClose={handleClose}
      open={drawerOpen}
    >
      {children}
    </Drawer>
  );
};

export default AppDrawer;

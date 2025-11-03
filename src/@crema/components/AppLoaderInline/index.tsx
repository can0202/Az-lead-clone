'use client';
import React from 'react';
import { Spin } from 'antd';
import styles from './style.module.scss';
import { SpinProps } from 'antd/lib';

const AppLoaderInline = (props: SpinProps) => {
  return (
    <div className={styles.app_loader}>
      <Spin {...props} />
      <div className="app_loader_bg"></div>
    </div>
  );
};

export default AppLoaderInline;

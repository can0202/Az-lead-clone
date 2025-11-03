'use client';
import React from 'react';
import { Spin } from 'antd';
import styles from './style.module.scss';
import { SpinProps } from 'antd/lib';

const AppLoaderUpload = (props: SpinProps) => {
  return (
    <div className={styles.app_loader}>
      <div>
        <Spin {...props} />
        <span>Đang tải...</span>
      </div>
      <div className="app_loader_bg"></div>
    </div>
  );
};

export default AppLoaderUpload;

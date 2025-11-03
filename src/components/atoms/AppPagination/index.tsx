import { Pagination } from 'antd';
import { PaginationProps } from 'antd/lib';
import React from 'react';

import styles from './style.module.scss';

const AppPagination = (props: PaginationProps) => {
  return <Pagination {...props} className={styles.app_pagination} />;
};

export default AppPagination;

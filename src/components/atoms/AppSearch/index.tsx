import React from 'react';
import { Input } from 'antd';
import { SearchProps } from 'antd/lib/input';

import styles from './style.module.scss';

type SearchCustomProps = {
  type?: 'string' | 'number';
};

const AppSearch = (props: SearchProps & SearchCustomProps) => {
  const { Search } = Input;
  return (
    <Search
      maxLength={255}
      allowClear
      enterButton={null}
      {...props}
      className={styles.app_search}
    />
  );
};

export default AppSearch;

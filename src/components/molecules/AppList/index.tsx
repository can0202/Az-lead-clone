import { Col, List, Row } from 'antd';
import React, { memo } from 'react';
import { ListProps } from 'antd/lib';
import clsx from 'clsx';

import AppLoader from '@crema/components/AppLoader';

import AppNotFound from '../AppNotFound';
import styles from './index.module.scss';

const AppList = (props: ListProps<any>) => {
  const { loading = false } = props;

  return (
    <List
      {...props}
      className={clsx(
        {
          [styles.app_list]: true,
          [styles.empty]: props.dataSource?.length === 0,
        },
        props.className,
      )}
      loading={{
        spinning: loading as boolean,
        indicator: <AppLoader />,
      }}
      locale={{
        emptyText: loading ? (
          <></>
        ) : (
          (props.locale?.emptyText ?? <AppNotFound />)
        ),
      }}
    />
  );
};

export default memo(AppList);

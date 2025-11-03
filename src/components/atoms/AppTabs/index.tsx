import { Tabs } from 'antd';
import { TabsProps } from 'antd/lib';
import clsx from 'clsx';

import styles from './index.module.scss';

const AppTabs = (props: TabsProps) => {
  const { items } = props;
  return (
    <Tabs
      {...props}
      items={items}
      className={clsx(
        {
          [styles.app_tabs]: true,
        },
        props.className,
      )}
    />
  );
};
export default AppTabs;

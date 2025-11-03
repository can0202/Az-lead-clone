import { Collapse } from 'antd';
import { CollapseProps } from 'antd/lib';
import clsx from 'clsx';

import styles from './style.module.scss';

const AppCollapse = (props: CollapseProps) => {
  return (
    <Collapse
      collapsible="icon"
      bordered={false}
      expandIconPosition="left"
      {...props}
      className={clsx(
        {
          [styles.app_collapse]: true,
        },
        props.className,
      )}
    />
  );
};

export default AppCollapse;

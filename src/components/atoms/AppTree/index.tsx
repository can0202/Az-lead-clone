import { Tree } from 'antd';
import { TreeProps } from 'antd/lib';
import clsx from 'clsx';

import styles from './index.module.scss';

const AppTree = (props: TreeProps) => {
  return <Tree {...props} className={clsx(styles.app_tree, props.className)} />;
};

export default AppTree;

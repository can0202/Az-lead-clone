import { Steps } from 'antd';
import { memo } from 'react';
import { StepsProps } from 'antd/lib';
import clsx from 'clsx';

import styles from './style.module.scss';

const AppProgress = (props: StepsProps) => {
  const { items, current } = props;
  return (
    <div className={styles.app_progress_wrapper}>
      <Steps
        items={items}
        current={current}
        size="small"
        responsive
        className={clsx({ [styles.app_progress]: true }, props.className)}
        {...props}
      />
    </div>
  );
};

export default memo(AppProgress);

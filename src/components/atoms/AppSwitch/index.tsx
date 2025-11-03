import { Switch, SwitchProps } from 'antd';

import styles from './style.module.scss';

const AppSwitch = (props: SwitchProps) => {
  return (
    <div className={styles.app_switch_wrapper}>
      <Switch className={styles.app_switch} {...props} />
    </div>
  );
};

export default AppSwitch;

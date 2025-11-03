import { AutoComplete } from 'antd';
import { AutoCompleteProps } from 'antd/lib';

import styles from './index.module.scss';

const AppAutoComplete = (props: AutoCompleteProps) => {
  return (
    <div className={styles.app_auto_complete_wrapper}>
      <AutoComplete {...props} className={styles.app_auto_complete} />
    </div>
  );
};

export default AppAutoComplete;

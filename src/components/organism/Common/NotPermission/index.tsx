import { memo } from 'react';

import AppCard from 'components/atoms/AppCard';
import Error403 from 'modules/errorPages/Error403';

import styles from './index.module.scss';

const NotPermission = () => {
  return (
    <AppCard
      style={{
        height: '100%',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        width: '100%',
      }}
      className={styles.not_permission_card}
    >
      <Error403 />
    </AppCard>
  );
};
export default memo(NotPermission);

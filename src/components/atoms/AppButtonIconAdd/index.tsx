import React from 'react';

import styles from './style.module.scss';
import AppButton from '../AppButton';

type AppButtonIconAddProps = {
  disabled?: boolean;
  onClick?: () => void;
  style?: any;
};

const AppButtonIconAdd = (props: AppButtonIconAddProps) => {
  const { disabled, onClick, style } = props;
  return (
    <AppButton
      type="primary"
      onClick={onClick}
      style={{ width: 'auto', height: '36px' }}
    >
      Thêm
    </AppButton>
  );
};

export default AppButtonIconAdd;

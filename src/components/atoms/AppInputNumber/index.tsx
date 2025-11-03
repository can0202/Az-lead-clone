import { InputNumber, InputNumberProps } from 'antd';
import React from 'react';

import styles from './style.module.scss';

export enum NumberType {
  INTEGER = 'integer',
  DECIMAL = 'decimal',
}

type AppInputNumberProps = {
  numberType?: NumberType;
} & InputNumberProps;
const AppInputNumber = (props: AppInputNumberProps) => {
  const { numberType = NumberType.DECIMAL } = props;
  const regex = numberType === NumberType.DECIMAL ? /[^\d.]/g : /\D/g;
  const regexKey = numberType === NumberType.DECIMAL ? /^[0-9.]+$/ : /[0-9]/;
  const handleKeyPress = (e) => {
    if (!regexKey.test(e.key)) {
      e.preventDefault(); // Prevent non-numeric characters
    }
  };

  return (
    <div className={styles.app_input_number_container}>
      <InputNumber
        min={0}
        // Confirm với BA ngày 16/09/2024. Trước đó chưa định nghĩa max, cập nhật thêm max length = 14
        maxLength={14}
        max={99999999999999}
        className={styles.app_input_number}
        onKeyPress={handleKeyPress}
        parser={(value) => value.replace(regex, '')}
        {...props}
      />
    </div>
  );
};

export default AppInputNumber;

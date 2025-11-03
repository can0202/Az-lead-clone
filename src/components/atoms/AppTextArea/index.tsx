import React from 'react';
import { Input } from 'antd';
import { TextAreaProps } from 'antd/lib/input';

import styles from './index.module.scss';

type AppTextAreaProps = {
  rows?: number;
};
const AppTextArea = (props: TextAreaProps & AppTextAreaProps) => {
  const { rows = 4 } = props;
  return (
    <Input.TextArea
      maxLength={1000}
      {...props}
      rows={rows}
      className={styles.textArea}
    />
  );
};

export default AppTextArea;

import { Form } from 'antd';
import { FormItemProps } from 'antd/lib';
import clsx from 'clsx';

import styles from './style.module.scss';

type AppFormItemProps = {
  children?: React.ReactNode;
  label?: string | React.ReactNode;
  fullWidth?: boolean;
};

const AppFormItem = (props: FormItemProps & AppFormItemProps) => {
  const { children, label } = props;
  return (
    <Form.Item
      {...props}
      className={clsx({
        [styles.app_form_item]: true,
        [styles.fullwidth]: props.fullWidth,
      })}
      label={label}
    >
      {children}
    </Form.Item>
  );
};
export default AppFormItem;

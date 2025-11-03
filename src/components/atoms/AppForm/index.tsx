import { Form, FormProps } from 'antd';
import clsx from 'clsx';

import styles from './style.module.scss';

interface AppFormProps extends FormProps {
  children: React.ReactNode;
}

const AppForm = ({ children, ...props }: AppFormProps) => {
  return (
    <Form
      {...props}
      layout={props.layout ? props.layout : 'vertical'}
      className={clsx(styles.app_form, props.className)}
    >
      {children}
    </Form>
  );
};

export default AppForm;

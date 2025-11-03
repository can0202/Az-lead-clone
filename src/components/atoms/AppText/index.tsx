import { TextProps } from 'antd/lib/typography/Text';
import { Typography } from 'antd';
import clsx from 'clsx';

import styles from './style.module.scss';

export type ClassNameType = {
  sm_title: 'sm_title';
};
const AppText = (props: TextProps) => {
  const { Text } = Typography;

  const { className, children, type } = props;
  return (
    <Text
      {...props}
      className={clsx(
        {
          [styles.default]: true,
          [styles.secondary]: type == 'secondary',
          [styles[className]]: true,
        },
        className,
      )}
    >
      {children}
    </Text>
  );
};
export default AppText;

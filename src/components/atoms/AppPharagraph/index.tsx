import { Typography } from 'antd';
import clsx from 'clsx';
import { ParagraphProps } from 'antd/es/typography/Paragraph';

import styles from './style.module.scss';

export type ClassNameType = {
  sm_title: 'sm_title';
};
const AppParagraph = (props: ParagraphProps) => {
  const { className, children, type } = props;
  const { Paragraph } = Typography;

  return (
    <Paragraph
      {...props}
      className={clsx(
        {
          [styles.default]: true,
          [styles.secondary]: type == 'secondary',
          [styles[className]]: true,
        },
        props.className,
      )}
    >
      {children}
    </Paragraph>
  );
};
export default AppParagraph;

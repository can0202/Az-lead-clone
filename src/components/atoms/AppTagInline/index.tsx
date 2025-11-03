import { Tag } from 'antd';
import { TagProps } from 'antd/lib';
import { memo } from 'react';

import { hex2rgba } from 'shared/constants/AppVariables';

import { CustomTagProps } from './interface';
import styles from './style.module.scss';

const AppTagInline = (props: CustomTagProps & TagProps) => {
  const { title, color } = props;

  return (
    <Tag
      {...props}
      color={color ? hex2rgba(color, 0.12) : null}
      style={{
        color: `#${color ?? 'bdbdbd'}`,
        marginRight: '4px',
      }}
      className={styles.app_tag_inline}
    >
      <span>{title}</span>
    </Tag>
  );
};

export default memo(AppTagInline);

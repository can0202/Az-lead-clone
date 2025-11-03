import { Tag } from 'antd';
import { TagProps } from 'antd/lib';
import { memo } from 'react';
import clsx from 'clsx';

import { hex2rgba } from 'shared/constants/AppVariables';

import { CustomTagProps } from './interface';
import styles from './style.module.scss';
import AppText from '../AppText';

const AppTag = (props: CustomTagProps & TagProps) => {
  const { title, color } = props;
  return (
    <Tag
      {...props}
      color={color ? hex2rgba(color, 0.12) : null}
      style={{
        ...props?.style,
        color: `#${color}` || '#bdbdbd',
        marginRight: '4px',
      }}
      className={clsx(styles.app_tag, props.className)}
    >
      <AppText
        style={{
          color: `#${color}` || '#bdbdbd',
        }}
        ellipsis
      >
        {title}
      </AppText>
    </Tag>
  );
};

export default memo(AppTag);

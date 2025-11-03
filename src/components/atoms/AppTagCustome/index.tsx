import { Tag, Tooltip } from 'antd';
import { TagProps } from 'antd/lib';
import { memo } from 'react';
import clsx from 'clsx';

import { hex2rgba } from 'shared/constants/AppVariables';

import { CustomTagProps } from './interface';
import styles from './style.module.scss';

const AppTagCustom = (props: CustomTagProps & TagProps) => {
  const { items, color, tooltip } = props;
  const renderTag = (content: any, key: any, tooltip = content) => (
    <Tooltip key={key} title={tooltip}>
      <Tag
        {...props}
        color={color ? hex2rgba(color, 0.12) : null}
        style={{
          ...props?.style,
          color: `#${color}` || '#bdbdbd',
          marginRight: '4px',
        }}
        className={clsx(styles.app_tag, props?.className)}
      >
        {content}
      </Tag>
    </Tooltip>
  );

  const renderTags = () => {
    if (items?.length > 2) {
      return (
        <>
          {renderTag(items[0], 0)}
          {renderTag(
            `+${items?.length - 1}`,
            'more',
            items.slice(1).join(', '),
          )}
        </>
      );
    }
    return items?.map((item, index) => renderTag(item, index));
  };

  return <>{renderTags()}</>;
};

export default memo(AppTagCustom);

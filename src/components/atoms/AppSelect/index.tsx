import React, { ChangeEvent } from 'react';
import { Select, Tag } from 'antd';
import { SelectProps } from 'antd/lib';
import clsx from 'clsx';

import styles from './style.module.scss';
import NotFoundSelect from '../NotFoundSelect';
import AppText from '../AppText';

type TagRender = SelectProps['tagRender'];

const { Option } = Select;
const AppSelect = (props: SelectProps) => {
  const { onChange, options } = props;
  const handleChange = (
    e: ChangeEvent<HTMLSelectElement>,
    option?: any,
  ): void => {
    if (onChange) {
      onChange(e, option);
    }
  };

  const tagRender: TagRender = (props) => {
    const { label, value, closable, onClose } = props;
    const onPreventMouseDown = (event: React.MouseEvent<HTMLSpanElement>) => {
      event.preventDefault();
      event.stopPropagation();
    };
    return (
      <Tag
        className={styles.tag_custom}
        color={'rgba(0, 0, 0, 0.06)'}
        onMouseDown={onPreventMouseDown}
        closable={closable}
        onClose={onClose}
        style={{ marginInlineEnd: 4, color: '#121111' }}
      >
        <AppText style={{ fontSize: 12, maxWidth: 200 }} ellipsis>
          {label || value}
        </AppText>
      </Tag>
    );
  };

  return (
    <div className={styles.app_select_wrapper}>
      <Select
        style={{ width: '100%' }}
        allowClear
        showSearch
        filterOption={(input?: any, option?: any) => {
          return (
            option?.label?.toLowerCase().indexOf(input?.toLowerCase()) >= 0
          );
        }}
        notFoundContent={<NotFoundSelect />}
        maxTagCount={'responsive'}
        className={clsx(styles.app_select, props.className)}
        onChange={handleChange}
        tagRender={tagRender}
        {...props}
      >
        {options?.map((option) => {
          return (
            <Option
              key={option.value}
              value={option.value}
              label={option.label || option.value}
              id={option.id}
            >
              {option.label || option.value}
            </Option>
          );
        })}
      </Select>
    </div>
  );
};

export default AppSelect;

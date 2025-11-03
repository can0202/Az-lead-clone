'use client';
import React, { ChangeEvent } from 'react';
import { Select, SelectProps, Tag } from 'antd';
import { FormInstance } from 'antd/lib';

import AppSelect from '../AppSelect';
import AppText from '../AppText';
const { Option } = Select;

type AppSelectAllProps = {
  form: FormInstance;
  initialValues?: string[];
  fieldName: string;
};

const AppSelectAll = (props: SelectProps & AppSelectAllProps) => {
  const { fieldName, form, initialValues, onChange, options } = props;
  const handleChange = (
    e: ChangeEvent<HTMLSelectElement>,
    option?: any,
  ): void => {
    if (onChange) {
      onChange(e, option);
    }
  };

  const handleSelectStatus = (selected: any) => {
    const optionsCurrent = form.getFieldValue([fieldName]);
    const statusValue: any = [];
    const optionsMock = options ?? [];
    optionsMock?.map((item: any) => {
      statusValue.push(item.value);
    });
    if (selected === '') {
      form.setFieldsValue({
        [fieldName]: statusValue,
      });
    } else {
      if (optionsCurrent?.length === optionsMock?.length - 1) {
        form.setFieldsValue({
          [fieldName]: statusValue,
        });
      } else {
        form.setFieldsValue({
          [fieldName]: [...new Set([...optionsCurrent, selected])],
        });
      }
    }
  };
  const handleDeselectStatus = (selected: any) => {
    const optionsCurrent = form.getFieldValue([fieldName]);
    if (selected === '') {
      form.setFieldsValue({
        [fieldName]: undefined,
      });
    } else {
      if (optionsCurrent?.includes('')) {
        const values = optionsCurrent?.filter(
          (item) => item != selected && item !== '',
        );
        form.setFieldsValue({
          [fieldName]: values,
        });
      } else {
        const value = optionsCurrent?.filter((item) => item !== selected);
        form.setFieldsValue({
          [fieldName]: value.length ? value : undefined,
        });
      }
    }
  };
  const handleTagRender = (props: any) => {
    const { label, value, closable, onClose } = props;
    const optionsCurrent = form.getFieldValue([fieldName]);
    const isHasAll = optionsCurrent && optionsCurrent?.includes('');

    let options: Array<string>;
    if (isHasAll) {
      options = optionsCurrent?.filter((item) => item === '');
    } else options = optionsCurrent?.filter((item) => item !== '');
    return (
      <>
        {(options?.includes(value) || !value) && (
          <Tag
            color={'#bdbdbd'}
            closable={closable}
            onClose={onClose}
            style={{ marginRight: 3 }}
          >
            <AppText style={{ fontSize: 12, maxWidth: 200 }} ellipsis>
              {label}
            </AppText>
          </Tag>
        )}
      </>
    );
  };
  const handleClear = () => {
    form?.setFieldsValue({
      [fieldName]: undefined,
    });
  };

  return (
    <AppSelect
      style={{ width: '100%' }}
      allowClear
      showSearch
      filterOption={(input: any, option: any) => {
        return option.label.toLowerCase().indexOf(input.toLowerCase()) >= 0;
      }}
      onClear={handleClear}
      onChange={handleChange}
      onSelect={handleSelectStatus}
      onDeselect={handleDeselectStatus}
      tagRender={handleTagRender}
      maxTagCount={'responsive'}
      mode="multiple"
      {...props}
    >
      {options?.map((option) => {
        return (
          <Option
            key={option.value}
            value={option.value}
            label={option.label}
            id={option.id}
          >
            {option.label}
          </Option>
        );
      })}
    </AppSelect>
  );
};

export default AppSelectAll;

/** @jsxRuntime classic */
/** @jsx jsx */
import { useEffect, useState } from 'react';
import { jsx } from '@emotion/react';
import { Flex, SelectProps, Tooltip } from 'antd';

import { Box, xcss } from '@atlaskit/primitives';
import { ValueType } from '@atlaskit/select';
import InlineEdit from '@atlaskit/inline-edit';

import styles from './style.module.scss';
import AppControlAction from '../AppControlAction';
import AppSelectLoadMore from '../AppSelectLoadMore';
import AppParagraph from '../AppPharagraph';

const containerStyles = xcss({
  paddingBlockStart: 'space.100',
  paddingInlineEnd: 'space.100',
  paddingBlockEnd: 'space.600',
});

const editViewContainerStyles = xcss({
  position: 'relative',
  zIndex: 'dialog',
});

interface OptionType {
  label: string;
  value: string;
  color?: string;
}

interface Props {
  values: ValueType<OptionType, true>;
  setValues: (value: ValueType<OptionType, true>) => void;
  placeholder?: string | React.ReactNode;
  isMulti?: boolean;
  handleSave?: (value: ValueType<OptionType, true>) => void;
  onGetOptions: (params: any) => void;
  searchParams: any;
  setSearchParams: (params: any) => void;
  handleAfterChange?: (values: any) => void;
  isParentTask?: boolean;
}

const AppInlineSelectMore = (props: Props & SelectProps) => {
  const {
    searchParams,
    setSearchParams,
    values,
    setValues,
    placeholder,
    isMulti = false,
    handleSave,
    onGetOptions,
    handleAfterChange,
    isParentTask = false,
  } = props;
  const [defaultValue, setDefaultValue] = useState<any>([]);
  const [draftOptions, setDraftOptions] = useState<any>([]);

  useEffect(() => {
    setSearchParams((pre) => {
      return { ...pre, searchText: '', page: 1 };
    });
    setDefaultValue(values);
    setDraftOptions(values);
  }, [values]);
  const handleChangeSelect = (e, options) => {
    if (!e) {
      setDraftOptions([]);
      return;
    }
    const values: any = isMulti ? options : [options];
    setDraftOptions(values);
  };
  const onConfirm = async (value: ValueType<OptionType, true>) => {
    setValues(draftOptions);
    const res: any = await handleSave?.(draftOptions);
    if (res) {
      handleAfterChange?.(draftOptions);
    } else {
      setValues(defaultValue);
    }
  };

  const tooltipLabel = values?.length
    ? values?.map((item: any) => item?.label || item?.value).join(', ')
    : '';

  return (
    <div className={styles.app_inline_select}>
      <Box xcss={containerStyles}>
        <InlineEdit<ValueType<OptionType, true>>
          defaultValue={values}
          label=""
          editView={(fieldProps) => (
            <Box xcss={editViewContainerStyles}>
              <AppSelectLoadMore
                autoFocus
                allowClear
                onGetOptions={onGetOptions}
                searchParams={searchParams}
                onChange={handleChangeSelect}
                defaultValue={values}
                placeholder={placeholder ? placeholder : 'Chọn giá trị'}
                mode={isMulti ? 'multiple' : undefined}
                {...props}
              />
            </Box>
          )}
          readView={() => {
            return (
              <Flex
                align="center"
                justify="space-between"
                style={{ padding: '2px 6px' }}
                gap={4}
              >
                {!values || values?.length === 0 ? (
                  <p className={styles.placeholder}>
                    {placeholder ? placeholder : 'Chọn giá trị'}
                  </p>
                ) : (
                  <Tooltip title={tooltipLabel}>
                    <AppParagraph ellipsis>
                      {values &&
                        values
                          ?.map(
                            (option: OptionType) =>
                              option?.label || option.value,
                          )
                          .join(', ')}
                    </AppParagraph>
                  </Tooltip>
                )}
                <div className="edit_button">
                  <AppControlAction variant="edit" />
                </div>
              </Flex>
            );
          }}
          onConfirm={onConfirm}
        />
      </Box>
    </div>
  );
};

export default AppInlineSelectMore;

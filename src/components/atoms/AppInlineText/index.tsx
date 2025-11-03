/** @jsxRuntime classic */
/** @jsx jsx */
import { useEffect, useState } from 'react';
import { jsx } from '@emotion/react';
import { Flex, Tooltip } from 'antd';

import { Box, xcss } from '@atlaskit/primitives';
import { ValueType } from '@atlaskit/select';
import InlineEdit from '@atlaskit/inline-edit';

import styles from './style.module.scss';
import AppFormItem from '../AppFormItem';
import AppInput from '../AppInput';
import AppControlAction from '../AppControlAction';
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
  fieldName?: string;
  values: ValueType<OptionType, true>;
  setValues: (value: ValueType<OptionType, true>) => void;
  placeholder?: any;
  handleSave?: (value: ValueType<OptionType, true>) => void;
}

const AppInlineText = (props: Props) => {
  const { values, setValues, placeholder, fieldName = '', handleSave } = props;
  const [defaultValue, setDefaultValue] = useState<any>('');
  const [draftValues, setDraftValues] = useState<any>('');

  useEffect(() => {
    setDefaultValue(values);
    setDraftValues(values);
  }, [values]);
  const onConfirm = async (
    value: ValueType<OptionType>,
    analyticsEvent: any,
  ) => {
    setValues(draftValues);
    const res: any = await handleSave?.(draftValues);
    if (res) setValues(draftValues);
    else setValues(defaultValue);
  };

  const handleChangeInput = (e: any) => {
    const value = e.target.value;
    setDraftValues(value);
  };

  return (
    <div className={styles.app_inline_text}>
      <Box xcss={containerStyles}>
        <InlineEdit<ValueType<OptionType, true>>
          defaultValue={values}
          label=""
          editView={(fieldProps) => (
            <Box xcss={editViewContainerStyles}>
              <AppFormItem name={fieldName}>
                <AppInput
                  autoFocus
                  type="text"
                  value={values}
                  defaultValue={values}
                  onChange={handleChangeInput}
                  placeholder={placeholder}
                />
              </AppFormItem>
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
                {!values ? (
                  <p className={styles.placeholder}>
                    {placeholder ? placeholder : 'Chọn giá trị'}
                  </p>
                ) : (
                  <Tooltip title={values}>
                    <AppParagraph ellipsis>{values}</AppParagraph>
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

export default AppInlineText;

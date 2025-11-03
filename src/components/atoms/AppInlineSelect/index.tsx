/** @jsxRuntime classic */
/** @jsx jsx */
import { useEffect, useState } from 'react';
import { jsx } from '@emotion/react';
import { Col, Flex, Row, SelectProps, Tooltip } from 'antd';

import { Box, xcss } from '@atlaskit/primitives';
import { ValueType } from '@atlaskit/select';
import Group from '@atlaskit/tag-group';
import {
  fontSize as getFontSize,
  gridSize as getGridSize,
} from '@atlaskit/theme/constants';
import InlineEdit from '@atlaskit/inline-edit';

import styles from './style.module.scss';
import AppSelect from '../AppSelect';
import AppFormItem from '../AppFormItem';
import AppControlAction from '../AppControlAction';

const containerStyles = xcss({
  paddingBlockStart: 'space.100',
  paddingInlineEnd: 'space.100',
  paddingBlockEnd: 'space.600',
});

const fontSize = getFontSize();
const gridSize = getGridSize();

const readViewContainerStyles = xcss({
  display: 'flex',
  maxWidth: '100%',
  height: `${(gridSize * 2.5) / fontSize}em`,
  paddingBlock: 'space.100',
  paddingInline: 'space.075',
  fontSize: `${fontSize}px`,
  lineHeight: `${(gridSize * 2.5) / fontSize}`,
});

const editViewContainerStyles = xcss({
  position: 'relative',
  zIndex: 'dialog',
});

const tagGroupContainerStyles = xcss({ padding: 'space.050' });
interface OptionType {
  label: string;
  value: string;
  color?: string;
}

interface Props {
  fieldName?: string;
  values: ValueType<OptionType, true>;
  setValues: (value: ValueType<OptionType, true>) => void;
  options: OptionType[];
  placeholder?: string | React.ReactNode;
  isMulti?: boolean;
  handleSave?: (value: ValueType<OptionType, true>) => void;
  isParentTask?: boolean;
}

const AppInlineSelect = (props: Props & SelectProps) => {
  const {
    values,
    setValues,
    options,
    placeholder,
    isMulti = false,
    fieldName = '',
    handleSave,
    isParentTask = false,
  } = props;
  const [draftOptions, setDraftOptions] = useState<any>([]);

  useEffect(() => {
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
  const onConfirm = (value: ValueType<OptionType, true>) => {
    if (!value) {
      setValues([]);
      return;
    }

    setValues(draftOptions);
    handleSave?.(draftOptions);
  };

  const tooltipLabel = values?.length
    ? values?.map((item: any) => item?.label).join(', ')
    : '';

  return (
    <div className={styles.app_inline_select}>
      <Box xcss={containerStyles}>
        <InlineEdit<ValueType<OptionType, true>>
          defaultValue={values}
          label=""
          editView={(fieldProps) => (
            <Box xcss={editViewContainerStyles}>
              <AppFormItem name={fieldName}>
                <AppSelect
                  options={options}
                  autoFocus
                  allowClear
                  defaultValue={
                    isMulti ? values?.map((item: any) => item?.value) : values
                  }
                  placeholder={placeholder ? placeholder : 'Chọn giá trị'}
                  mode={isMulti ? 'multiple' : undefined}
                  onChange={handleChangeSelect}
                  {...props}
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
                {!values || values?.length === 0 ? (
                  <p className={styles.placeholder}>
                    {placeholder ? placeholder : 'Chọn giá trị'}
                  </p>
                ) : (
                  <Tooltip title={tooltipLabel}>
                    <Row className={isParentTask ? styles.parentTask : ''}>
                      <Col flex={'auto'} className="limit-text limit-text-1">
                        {values &&
                          values
                            ?.map(
                              (option: OptionType) =>
                                option?.label || option.value,
                            )
                            .join(', ')}
                      </Col>
                    </Row>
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

export default AppInlineSelect;

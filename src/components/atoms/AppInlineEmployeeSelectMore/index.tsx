/** @jsxRuntime classic */
/** @jsx jsx */
import { useEffect, useState } from 'react';
import { jsx } from '@emotion/react';
import { Col, Row, SelectProps } from 'antd';

import { Box, xcss } from '@atlaskit/primitives';
import { ValueType } from '@atlaskit/select';
import {
  fontSize as getFontSize,
  gridSize as getGridSize,
} from '@atlaskit/theme/constants';
import InlineEdit from '@atlaskit/inline-edit';
import EmployeeGroupDisplay from 'components/molecules/EmployeeGroupDisplay';

import styles from './style.module.scss';
import AppControlAction from '../AppControlAction';
import AppSelectLoadMore from '../AppSelectLoadMore';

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

const AppInlineEmployeeSelectMore = (props: Props & SelectProps) => {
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
          readView={() =>
            !values || values?.length === 0 ? (
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                }}
              >
                <Box xcss={readViewContainerStyles}>
                  <p className={styles.placeholder}>
                    {placeholder ? placeholder : 'Chọn giá trị'}
                  </p>
                </Box>
                <div className="edit_button">
                  <AppControlAction variant="edit" />
                </div>
              </div>
            ) : (
              <Row
                justify={'space-between'}
                wrap={false}
                style={{ width: '100%' }}
                align={'middle'}
                gutter={[4, 4]}
              >
                <Col
                  style={{ flex: 'auto', marginRight: 4, padding: '2px 6px' }}
                >
                  <EmployeeGroupDisplay items={values} />
                </Col>
                <Col flex={'30px'} className="edit_button">
                  <AppControlAction variant="edit" />
                </Col>
              </Row>
            )
          }
          onConfirm={onConfirm}
        />
      </Box>
    </div>
  );
};

export default AppInlineEmployeeSelectMore;

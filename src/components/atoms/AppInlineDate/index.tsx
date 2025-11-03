/** @jsxRuntime classic */
/** @jsx jsx */
import { useEffect, useState } from 'react';
import { jsx } from '@emotion/react';
import { Flex } from 'antd';
import { DatePickerProps } from 'antd/lib';
import dayjs, { Dayjs } from 'dayjs';

import { Box, xcss } from '@atlaskit/primitives';
import { ValueType } from '@atlaskit/select';
import InlineEdit from '@atlaskit/inline-edit';
import { dateTimeFormat } from 'shared/constants/AppConst';

import styles from './style.module.scss';
import AppDatePicker from '../AppDatePicker';
import AppControlAction from '../AppControlAction';
import AppParagraph from '../AppPharagraph';

const containerStyles = xcss({
  paddingBlockStart: 'space.100',
  paddingInlineEnd: 'space.100',
  paddingBlockEnd: 'space.600',
});

interface OptionType {
  label: string;
  value: string;
}

interface Props {
  value: string;
  setValue: (value: string) => void;
  placeholder?: string | React.ReactNode;
  handleSave?: (value: string) => Promise<boolean> | boolean;
}

const AppInlineDate: React.FC<Props & DatePickerProps> = ({
  value,
  setValue,
  placeholder,
  handleSave,
  ...datePickerProps
}) => {
  const [isEditing, setEditing] = useState<boolean>(false);
  const [draftValue, setDraftValue] = useState<string>(value);
  const [defaultValue, setDefaultValue] = useState<string>(value);

  useEffect(() => {
    setDraftValue(value);
    setDefaultValue(value);
  }, [value]);

  const handleChangeDatePicker = (date: Dayjs | null, dateString: string) => {
    setDraftValue(dateString);
  };

  const onConfirm = async () => {
    if (draftValue === value) {
      // setEditing(false);
      return;
    }
    setValue(draftValue);
    setEditing(false);
    const res = await handleSave?.(draftValue);
    if (res === false) {
      setValue(defaultValue); // Nếu lưu thất bại, khôi phục giá trị cũ
    }
  };

  return (
    <div className={styles.app_inline_date}>
      <Box xcss={containerStyles}>
        <InlineEdit<ValueType<OptionType, true>>
          isEditing={isEditing}
          defaultValue={value}
          label=""
          editView={(fieldProps) => (
            <AppDatePicker
              {...fieldProps}
              {...datePickerProps}
              showTime
              autoFocus
              allowClear
              value={draftValue ? dayjs(draftValue, dateTimeFormat[1]) : null}
              placeholder={dateTimeFormat[1].toLowerCase()}
              format={dateTimeFormat[1]}
              onChange={handleChangeDatePicker}
            />
          )}
          readView={() => (
            <Flex
              align="center"
              justify="space-between"
              style={{ padding: '2px 6px' }}
              gap={4}
            >
              {!value ? (
                <p className={styles.placeholder}>
                  {placeholder || 'hh:mm:ss dd/mm/yyyy'}
                </p>
              ) : (
                <AppParagraph ellipsis>{value}</AppParagraph>
              )}
              <div className="edit_button">
                <AppControlAction variant="edit" />
              </div>
            </Flex>
          )}
          onConfirm={onConfirm}
          onCancel={() => {
            setDraftValue(defaultValue);
            setEditing(false);
          }}
          onEdit={() => setEditing(true)}
        />
      </Box>
    </div>
  );
};

export default AppInlineDate;

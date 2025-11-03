/** @jsxRuntime classic */
/** @jsx jsx */
import { jsx } from '@emotion/react';
import { useEffect, useState } from 'react';

import { Box, xcss } from '@atlaskit/primitives';
import Group from '@atlaskit/tag-group';
import {
  fontSize as getFontSize,
  gridSize as getGridSize,
} from '@atlaskit/theme/constants';
import InlineEdit from '@atlaskit/inline-edit';
import { AttachmentType } from 'shared/constants/AppVariables';

import styles from './style.module.scss';
import EditorV2 from '../EditorV2';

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
interface Props {
  fieldName?: string;
  data: string;
  setData: (data: string) => void;
  placeholder?: string | React.ReactNode;
  handleSave?: (value: string) => void;
}

const AppInlineEditor = (props: Props) => {
  const { data, setData, placeholder, handleSave } = props;

  const [draftData, setDraftData] = useState<string>('');
  useEffect(() => {
    setDraftData(data);
  }, [data]);
  const handleConfirm = (value: string) => {
    handleSave?.(draftData);
  };

  const handleCancel = () => {
    setDraftData(data);
  };

  return (
    <div className={styles.app_inline_editor}>
      <Box xcss={containerStyles}>
        <InlineEdit<string>
          defaultValue={data}
          label=""
          editView={(fieldProps) => (
            <Box xcss={editViewContainerStyles}>
              <EditorV2
                data={draftData}
                setData={setDraftData}
                uploadType={AttachmentType.FILE_TASK_EDITOR}
              />
            </Box>
          )}
          readView={() =>
            !data ? (
              <Box xcss={readViewContainerStyles}>
                <p className={styles.placeholder}>
                  {placeholder ? placeholder : 'Chọn giá trị'}
                </p>
              </Box>
            ) : (
              <Box xcss={tagGroupContainerStyles}>
                <Group>
                  {<div dangerouslySetInnerHTML={{ __html: data }} />}
                </Group>
              </Box>
            )
          }
          onConfirm={handleConfirm}
          onCancel={handleCancel}
        />
      </Box>
    </div>
  );
};

export default AppInlineEditor;

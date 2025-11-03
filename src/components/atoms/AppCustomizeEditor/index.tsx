/** @jsxRuntime classic */
/** @jsx jsx */
import { jsx } from '@emotion/react';
import { useEffect, useState } from 'react';

import { Box, xcss } from '@atlaskit/primitives';
import Group from '@atlaskit/tag-group';
import { AttachmentType } from 'shared/constants/AppVariables';

import styles from './style.module.scss';
import AppText from '../AppText';
import EditorV2 from '../EditorV2';

const containerStyles = xcss({
  paddingBlockStart: 'space.100',
  paddingInlineEnd: 'space.100',
  paddingBlockEnd: 'space.600',
});

const tagGroupContainerStyles = xcss({ padding: 'space.050' });
interface Props {
  editable?: boolean;
  fieldName?: string;
  description: string;
  handleSave?: (value: string) => void;
}

const AppCustomizeEditor = (props: Props) => {
  const { editable, description, handleSave } = props;
  const [data, setData] = useState<string>(description);
  const [draftData, setDraftData] = useState<string>('');
  const [isShowEditor, setIsShowEditor] = useState<boolean>(false);
  useEffect(() => {
    setData(description);
    setDraftData(description);
  }, [description]);
  const handleConfirm = async (value: any) => {
    const res: any = await handleSave?.(draftData);
    if (res) {
      setData(draftData);
    }
    setIsShowEditor(false);
  };

  const handleCancel = () => {
    setDraftData(data);
    setIsShowEditor(false);
  };

  const handleShowEditor = () => {
    if (!editable) return;
    setIsShowEditor(true);
  };

  return (
    <div className={styles.app_inline_editor}>
      <Box xcss={containerStyles}>
        <div style={{ display: `${isShowEditor ? 'block' : 'none'}` }}>
          <EditorV2
            data={draftData}
            setData={setDraftData}
            uploadType={AttachmentType.FILE_TASK_EDITOR}
          />
          <div className={styles.button_editor_customize}>
            <button onClick={handleConfirm}>
              <span>
                <svg
                  width="16"
                  height="16"
                  viewBox="0 0 24 24"
                  role="presentation"
                >
                  <path
                    d="M6.735 12.322a1 1 0 00-1.47 1.356l3.612 3.919c.537.526 1.337.526 1.834.03l.364-.359a2335.638 2335.638 0 003.939-3.883l.04-.04a492.598 492.598 0 003.658-3.643 1 1 0 00-1.424-1.404 518.42 518.42 0 01-3.64 3.625l-.04.04a2049.114 2049.114 0 01-3.775 3.722l-3.098-3.363z"
                    fill="currentColor"
                  />
                </svg>
              </span>
            </button>
            <button onClick={handleCancel}>
              <svg
                width="16"
                height="16"
                viewBox="0 0 24 24"
                role="presentation"
              >
                <path
                  d="M12 10.586L6.707 5.293a1 1 0 00-1.414 1.414L10.586 12l-5.293 5.293a1 1 0 001.414 1.414L12 13.414l5.293 5.293a1 1 0 001.414-1.414L13.414 12l5.293-5.293a1 1 0 10-1.414-1.414L12 10.586z"
                  fill="currentColor"
                />
              </svg>
            </button>
          </div>
        </div>

        {!isShowEditor && (
          <Box xcss={tagGroupContainerStyles} onClick={handleShowEditor}>
            <Group>
              {!data ? (
                <AppText italic type="secondary">
                  Nhập mô tả
                </AppText>
              ) : (
                <div
                  dangerouslySetInnerHTML={{ __html: data }}
                  className={styles.content_editor_customize}
                />
              )}
            </Group>
          </Box>
        )}
      </Box>
    </div>
  );
};

export default AppCustomizeEditor;

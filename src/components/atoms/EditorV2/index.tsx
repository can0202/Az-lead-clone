import dynamic from 'next/dynamic';
import { memo } from 'react';

import { EditorGlobalProps } from './EditorGlobal';
const Editor = dynamic(() => import('./EditorGlobal'), { ssr: false });

const EditorV2 = (props: EditorGlobalProps) => {
  const {
    data = '',
    setData,
    mentions,
    uploadType,
    handleChangeEditor,
    onUploadingImage,
    placeholder = '',
  } = props;
  return (
    <Editor
      data={data}
      setData={setData}
      mentions={mentions}
      uploadType={uploadType}
      handleChangeEditor={handleChangeEditor}
      onUploadingImage={onUploadingImage}
      placeholder={placeholder}
    />
  );
};
export default memo(EditorV2);

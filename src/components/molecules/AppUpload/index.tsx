import React from 'react';
import { UploadOutlined } from '@ant-design/icons';
import type { UploadProps } from 'antd';
import { Button, message, Upload } from 'antd';

const AppUpload = () => {
  const notificated = React.useRef<boolean>(false);
  const props: UploadProps = {
    multiple: true,
    beforeUpload: (file, fileList) => {
      const index = fileList.indexOf(file);
      const maxLimit = 2; // lowered limit only to test
      if (fileList.length > maxLimit) {
        if (!notificated.current) {
          notificated.current = true;
          message.error(`Only 10 files allowed`);
        }

        if (index === fileList.length - 1) {
          // reached last upload item
          // we must reset notification status now
          notificated.current = false;
        }
        return false;
      }

      const maxFileSize = 250 * 1024 * 1024; // 250MB limit
      if (file.size > maxFileSize) {
        message.error(`${file.name} file upload failed (exceeds 250MB)`);
        console.error('File size exceeds the limit of 250MB');
        return false;
      }
      return true;
    },
  };

  return (
    <Upload {...props}>
      <Button icon={<UploadOutlined />}>Upload</Button>
    </Upload>
  );
};

export default AppUpload;

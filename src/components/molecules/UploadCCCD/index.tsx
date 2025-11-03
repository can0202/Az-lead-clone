import { Card, Flex, message, Spin, Tooltip, Upload } from 'antd';
import type { UploadChangeParam } from 'antd/es/upload';
import type { UploadFile, UploadProps } from 'antd/es/upload/interface';
import React, { useState } from 'react';
import { useDispatch } from 'react-redux';
import { DeleteOutlined, LoadingOutlined } from '@ant-design/icons';
import Image from 'next/image';

import { onRemoveFile, onUploadFile } from 'redux/actions/UploadCommon';
import {
  createImageJson,
  getExtensionFileIcon,
  getFileExtension,
} from 'utils/FileHelper';
import UploadIcon from 'assets/icon/download_pro.svg';
import { AttachmentType } from 'shared/constants/AppVariables';
import AppText from 'components/atoms/AppText';

import styles from './style.module.scss';
import FileUpload from '../FileUpload';

interface FileItemProps {
  file: UploadFile;
  onRemove: (file: UploadFile) => void;
}

const FileItem: React.FC<FileItemProps> = ({ file, onRemove }) => {
  const fileName = file.name;
  const renderAction = () => {
    if (file.status === 'uploading') {
      return <Spin indicator={<LoadingOutlined />} />;
    }
    return (
      <>
        <svg
          style={{ color: 'red', cursor: 'pointer', display: 'flex' }}
          onClick={() => {
            onRemove(file);
          }}
          width="20"
          height="20"
          viewBox="0 0 20 20"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <g id=" Icon Close">
            <path
              id="Vector"
              fill-rule="evenodd"
              clip-rule="evenodd"
              d="M4.55806 4.55855C4.80214 4.31447 5.19786 4.31447 5.44194 4.55855L10 9.1166L14.5581 4.55855C14.8021 4.31447 15.1979 4.31447 15.4419 4.55855C15.686 4.80262 15.686 5.19835 15.4419 5.44243L10.8839 10.0005L15.4419 14.5585C15.686 14.8026 15.686 15.1984 15.4419 15.4424C15.1979 15.6865 14.8021 15.6865 14.5581 15.4424L10 10.8844L5.44194 15.4424C5.19786 15.6865 4.80214 15.6865 4.55806 15.4424C4.31398 15.1984 4.31398 14.8026 4.55806 14.5585L9.11612 10.0005L4.55806 5.44243C4.31398 5.19835 4.31398 4.80262 4.55806 4.55855Z"
              fill="#121111"
            />
          </g>
        </svg>
      </>
    );
  };

  return (
    <div
      style={{
        width: '100%',
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        padding: 8,
        border: '1px solid #ced3d9',
        borderRadius: 8,
      }}
    >
      <Flex align="center" gap={8}>
        <Image
          width={36}
          height={36}
          src={getExtensionFileIcon(fileName)}
          alt={`${fileName}`}
        />
        <AppText ellipsis style={{ maxWidth: 200 }}>
          {' '}
          {file.name}
        </AppText>
      </Flex>
      {renderAction()}
    </div>
  );
};

interface AppDropZonesProps {
  attachmentType: AttachmentType;
  fileList: Array<any>;
  setFileList: (fileList: any) => void;
  onAfterChange: (file: Array<any>) => void;
}

const UploadCCCD = (props: AppDropZonesProps & UploadProps) => {
  const {
    attachmentType,
    fileList,
    setFileList,
    maxCount = 1,
    onAfterChange,
  } = props;

  return (
    <>
      {/* <Upload
        className={styles.app_drop_zone}
        listType="picture-card"
        showUploadList={{ showPreviewIcon: false }}
        disabled={fileList?.length >= maxCount}
        onChange={handleChange}
        onRemove={handleRemove}
        customRequest={handleCustomRequest}
        multiple={false}
        fileList={fileList}
        accept=".jpg,.jpeg,.png"
        itemRender={(originNode, file: any, fileList, action) => {
          return (
            <FileItem
              key={file.uid}
              file={file}
              onRemove={() => {
                action.remove();
              }}
            />
          );
        }}
        {...uploadProps}
      >
        <>
          {fileList.length <= maxCount && (
            <>
              <div>
                <img src={UploadIcon.src} alt="" />
                <div className={styles.note_wrapper}>
                  <p className={styles.note_title}>
                    Kéo thả hoặc tải tệp lên tại đây.
                  </p>
                  <p className={styles.note_description}>
                    Dung lượng tối đa 20MB. Hỗ trợ file: PNG, JPG, JPEG.
                  </p>
                </div>
              </div>
            </>
          )}
        </>
      </Upload> */}
      <FileUpload
        fileList={fileList}
        setFileList={setFileList}
        attachmentType={attachmentType}
        fullWidth={true}
        acceptDelete={false}
        draggerProps={{
          accept: '.jpg,.jpeg,.png',
          maxCount: 1,
          multiple: false,
        }}
        onAfterChange={onAfterChange}
      />
    </>
  );
};

export default UploadCCCD;

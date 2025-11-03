import { Image, message, Upload } from 'antd';
import type { UploadChangeParam } from 'antd/es/upload';
import type { UploadFile, UploadProps } from 'antd/es/upload/interface';
import React, { useEffect, useState } from 'react';
import { useDispatch } from 'react-redux';

import { onRemoveFile, onUploadFile } from 'redux/actions/UploadCommon';
import { createImageJson, getFileExtension } from 'utils/FileHelper';
import UploadIcon from 'assets/icon/download_pro.svg';
import AppLoader from '@crema/components/AppLoader';
import { AttachmentType } from 'shared/constants/AppVariables';
import AppCheckbox from 'components/atoms/AppCheckbox';

import RenderItemImage from '../RenderItemImage';
import styles from './style.module.scss';

interface AppDropZonesProps {
  placeholder?: string | React.ReactNode;
  fileList: Array<any>;
  setFileList: (fileList: any) => void;
  minLength?: number;
  maxLength?: number;
  required?: boolean;
  multiple?: boolean;
  handleAfterChange?: (file: any) => void;
}

const AppDropZones = (props: AppDropZonesProps & UploadProps) => {
  const {
    placeholder,
    fileList,
    setFileList,
    minLength = 1,
    maxLength = 20,
    required,
    multiple,
    handleAfterChange,
  } = props;
  const dispatch = useDispatch();
  const notificated = React.useRef<boolean>(false);
  const [loading, setLoading] = useState(false);
  const [avatar, setAvatar] = useState(null); // Lưu trữ ảnh đại diện
  const [checked, setChecked] = React.useState(false);
  const [currentFile, setCurrentFile] = useState(null);
  const [avatarFile, setAvatarFile] = useState(null);

  const handleChange: UploadProps['onChange'] = (
    info: UploadChangeParam<UploadFile>,
  ) => {
    if (info.file.status === 'uploading') {
      setLoading(true);
    }
    if (info.file.status === 'done' || info.file.status === 'error') {
      setLoading(false);
    }
    const responses = info.fileList.map((file) => file.response || file);
    const newFileList = responses.length > 0 ? responses : info.fileList;
    setFileList(newFileList);
    handleAfterChange?.(responses);
    // Thiết lập ảnh đại diện nếu chưa có
    if (!avatar && newFileList?.length > 0) {
      setAvatar(newFileList[0].uid);
    }
  };

  const handleRemove = async (file: UploadFile) => {
    const id: string = file?.uid;
    if (file.error) return;
    await onRemoveFile(id);
    const updatedFileList = fileList.filter((item) => item.uid !== file.uid);
    setFileList((pre) => [...updatedFileList]);
  };

  const handleCustomRequest = async (options: any) => {
    const { onSuccess, onError, file, onProgress } = options;
    const attachmentType = AttachmentType.IMG_INVENTORY;
    const res: any = await dispatch(onUploadFile(file, attachmentType));
    if (res) {
      const { id, fileName, mimeType, url } = res;
      const extention = getFileExtension(fileName);
      const typeUpload = attachmentType;
      const newFile = createImageJson(id, url, fileName, extention, typeUpload);
      onSuccess(newFile);
    } else {
      const error = new Error('Some error');
      onError({ error });
    }
  };

  const propsss: UploadProps = {
    multiple: true,
    beforeUpload: (file, fileListUpload) => {
      const index = fileListUpload.indexOf(file) + fileList.length;
      const totalLength = fileList.length + fileListUpload.length;
      if (fileListUpload.length + fileList.length > maxLength) {
        if (!notificated.current) {
          notificated.current = true;
          message.error(
            `Bạn chỉ được tải lên tối đa ${maxLength} tệp. Vui lòng kiểm tra lại.`,
          );
        }
        if (index === totalLength - 1) {
          notificated.current = false;
        }
        return Upload.LIST_IGNORE;
      }

      return true;
    },
  };

  const handleSetAsAvatar = (file: any) => {
    const updatedFileList = fileList.filter((item) => item.uid !== file.uid);
    updatedFileList.unshift(file);
    setAvatarFile(updatedFileList[0]);
    setFileList((pre) => [...updatedFileList]);
    handleAfterChange(updatedFileList);
  };

  return (
    <>
      <Upload
        className={styles.app_drop_zone}
        listType="picture-card"
        showUploadList={false}
        onChange={handleChange}
        onRemove={handleRemove}
        customRequest={handleCustomRequest}
        multiple={multiple}
        fileList={fileList}
        accept=".jpg,.jpeg,.png"
        {...propsss}
      >
        {loading && <AppLoader />}
        {fileList.length <= maxLength && (
          <div>
            <Image src={UploadIcon.src} alt="" preview={false} />
            {placeholder}
          </div>
        )}
      </Upload>
      <Image.PreviewGroup
        key={fileList[0]?.uid}
        preview={{
          style: {
            width: '100%',
            height: '100%',
            position: 'relative',
            zIndex: 999,
          },
          afterOpenChange: (e) => {
            if (!e && checked && currentFile) {
              handleSetAsAvatar(currentFile);
              setChecked(false);
            }
          },
          imageRender: (originalNode, { current }) => {
            const file = fileList[current];
            setCurrentFile(file);
            const isAvatar = file?.uid === fileList[0]?.uid;
            return (
              <>
                {originalNode}
                {!isAvatar && (
                  <div className="lable_selected_avatar">
                    <span>Chọn làm ảnh đại diện</span>
                    <AppCheckbox
                      onChange={(e) => setChecked(e.target.checked)}
                      checked={checked}
                    />
                  </div>
                )}
              </>
            );
          },
        }}
      >
        <div className={styles.image_preview_list}>
          {fileList?.map((file, index) => {
            const isAvatar = file.uid === fileList[0]?.uid;
            return (
              <RenderItemImage
                key={index}
                file={file}
                isAvatar={isAvatar}
                remove={() => handleRemove(file)}
                handleSetAvatar={handleSetAsAvatar}
              />
            );
          })}
        </div>
      </Image.PreviewGroup>
      {required && fileList.length < minLength && (
        <p>{`Bạn cần tải lên ít nhất ${minLength} ảnh`}</p>
      )}
    </>
  );
};

export default AppDropZones;

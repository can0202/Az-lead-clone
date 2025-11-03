import React, { useState } from 'react';
import { Button, List, Progress, Flex, Row, Col } from 'antd';
import { useDispatch } from 'react-redux';
import { DraggerProps, UploadProps } from 'antd/lib';
import Image from 'next/image';
import { useIntl } from 'react-intl';
import Dragger from 'antd/es/upload/Dragger';

import AppParagraph from 'components/atoms/AppPharagraph';
import { AttachmentType } from 'shared/constants/AppVariables';
import { onRemoveFile, onUploadFile } from 'redux/actions/UploadCommon';
import {
  createImageJson,
  getExtensionFileIcon,
  getFileExtension,
} from 'utils/FileHelper';
import UploadIcon from 'assets/icon/download_pro.svg';
import { onDownloadFile } from 'redux/actions/Files';
import AppText from 'components/atoms/AppText';

import AppModalV3, { AppModalProps } from '../AppModalV3';
import styles from './style.module.scss';

import './index.scss';

export const DeleteIcon = () => {
  return (
    <svg
      width="20"
      height="20"
      viewBox="0 0 20 20"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <path
        fill-rule="evenodd"
        clip-rule="evenodd"
        d="M8.59146 1.87502H11.4093C11.5897 1.8749 11.7468 1.8748 11.8951 1.89849C12.4812 1.99208 12.9884 2.35762 13.2625 2.88403C13.3319 3.01727 13.3814 3.16634 13.4384 3.33745L13.5314 3.61654C13.5471 3.66378 13.5516 3.67715 13.5554 3.68768C13.7014 4.09111 14.0797 4.36383 14.5086 4.3747C14.5199 4.37498 14.5337 4.37503 14.5837 4.37503H17.0837C17.4289 4.37503 17.7087 4.65485 17.7087 5.00003C17.7087 5.34521 17.4289 5.62503 17.0837 5.62503H2.91699C2.57181 5.62503 2.29199 5.34521 2.29199 5.00003C2.29199 4.65485 2.57181 4.37503 2.91699 4.37503H5.41706C5.4671 4.37503 5.48091 4.37498 5.49219 4.3747C5.92106 4.36383 6.29941 4.09113 6.44534 3.6877C6.44918 3.67709 6.45359 3.66401 6.46942 3.61654L6.56242 3.33747C6.61934 3.16637 6.66893 3.01728 6.73831 2.88403C7.01243 2.35762 7.5196 1.99208 8.10568 1.89849C8.25403 1.8748 8.41113 1.8749 8.59146 1.87502ZM7.50712 4.37503C7.55004 4.29085 7.58808 4.20337 7.62081 4.1129C7.63074 4.08543 7.64049 4.05619 7.65301 4.01861L7.73618 3.7691C7.81215 3.54118 7.82965 3.49469 7.847 3.46137C7.93837 3.2859 8.10743 3.16405 8.30279 3.13285C8.33989 3.12693 8.38952 3.12503 8.62978 3.12503H11.371C11.6113 3.12503 11.6609 3.12693 11.698 3.13285C11.8934 3.16405 12.0624 3.2859 12.1538 3.46137C12.1711 3.49469 12.1886 3.54117 12.2646 3.7691L12.3477 4.01846L12.38 4.11292C12.4127 4.20338 12.4507 4.29085 12.4937 4.37503H7.50712Z"
        fill="#121111"
      />
      <path
        d="M4.92957 7.04179C4.90661 6.69738 4.60879 6.43679 4.26438 6.45975C3.91996 6.48271 3.65937 6.78053 3.68234 7.12494L4.06854 12.9181C4.13979 13.987 4.19734 14.8505 4.33232 15.528C4.47265 16.2324 4.71133 16.8208 5.20433 17.2821C5.69732 17.7433 6.30028 17.9423 7.01249 18.0355C7.69751 18.1251 8.56286 18.125 9.63416 18.125H10.3666C11.4379 18.125 12.3033 18.1251 12.9883 18.0355C13.7005 17.9423 14.3035 17.7433 14.7965 17.2821C15.2895 16.8208 15.5281 16.2324 15.6685 15.528C15.8034 14.8505 15.861 13.987 15.9322 12.9181L16.3185 7.12494C16.3414 6.78053 16.0808 6.48271 15.7364 6.45975C15.392 6.43679 15.0942 6.69738 15.0712 7.04179L14.6879 12.7911C14.6131 13.9143 14.5597 14.6958 14.4426 15.2838C14.3289 15.8542 14.1703 16.1561 13.9425 16.3692C13.7146 16.5824 13.4028 16.7206 12.8262 16.796C12.2317 16.8738 11.4483 16.875 10.3226 16.875H9.67816C8.55246 16.875 7.76912 16.8738 7.17462 16.796C6.59795 16.7206 6.28615 16.5824 6.05831 16.3692C5.83046 16.1561 5.67185 15.8542 5.55823 15.2838C5.44109 14.6958 5.38773 13.9143 5.31285 12.7911L4.92957 7.04179Z"
        fill="#121111"
      />
      <path
        d="M7.85488 8.5448C8.19834 8.51045 8.50462 8.76104 8.53897 9.10451L8.95563 13.2712C8.98998 13.6146 8.73939 13.9209 8.39593 13.9553C8.05246 13.9896 7.74618 13.739 7.71184 13.3956L7.29517 9.22889C7.26082 8.88542 7.51141 8.57915 7.85488 8.5448Z"
        fill="#121111"
      />
      <path
        d="M12.1459 8.5448C12.4894 8.57915 12.74 8.88542 12.7056 9.22889L12.289 13.3956C12.2546 13.739 11.9483 13.9896 11.6049 13.9553C11.2614 13.9209 11.0108 13.6146 11.0452 13.2712L11.4618 9.10451C11.4962 8.76104 11.8025 8.51045 12.1459 8.5448Z"
        fill="#121111"
      />
    </svg>
  );
};

export const DoneIcon = () => (
  <svg
    width="24"
    height="24"
    viewBox="0 0 24 24"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
  >
    <path
      fill-rule="evenodd"
      clip-rule="evenodd"
      d="M18.3337 9.99984C18.3337 14.6022 14.6027 18.3332 10.0003 18.3332C5.39795 18.3332 1.66699 14.6022 1.66699 9.99984C1.66699 5.39746 5.39795 1.6665 10.0003 1.6665C14.6027 1.6665 18.3337 5.39746 18.3337 9.99984ZM13.3589 7.47456C13.603 7.71864 13.603 8.11437 13.3589 8.35845L9.19227 12.5251C8.94819 12.7692 8.55246 12.7692 8.30838 12.5251L6.64172 10.8584C6.39764 10.6144 6.39764 10.2186 6.64172 9.97456C6.8858 9.73048 7.28152 9.73048 7.5256 9.97456L8.75033 11.1993L10.6127 9.33693L12.4751 7.47456C12.7191 7.23048 13.1149 7.23048 13.3589 7.47456Z"
      fill="#32D57E"
    />
  </svg>
);
export const ErrorIcon = ({ onClick }: { onClick?: () => void }) => (
  <svg
    style={{
      cursor: 'pointer',
      width: '32px',
      height: '32px',
      display: 'flex',
      justifyContent: 'center',
      alignItems: 'center',
      marginTop: 3,
    }}
    width="32"
    height="32"
    viewBox="0 0 24 24"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    onClick={onClick} // Thêm sự kiện onClick
  >
    <path
      style={{ marginTop: '4px' }}
      d="M15.2144 2.92357C15.448 3.02031 15.6003 3.24821 15.6003 3.50099V7.03653C15.6003 7.38171 15.3204 7.66153 14.9753 7.66153H11.4397C11.1869 7.66153 10.959 7.50925 10.8623 7.27571C10.7656 7.04216 10.819 6.77334 10.9978 6.59459L12.3336 5.25875C10.1392 4.34093 7.51305 4.77575 5.72757 6.56123C3.36815 8.92065 3.36815 12.746 5.72757 15.1054C8.08699 17.4649 11.9124 17.4649 14.2718 15.1054C15.6436 13.7336 16.2182 11.8668 15.9943 10.0781C15.9514 9.73558 16.1943 9.42316 16.5368 9.38027C16.8793 9.33739 17.1917 9.58028 17.2346 9.92278C17.5044 12.0778 16.8119 14.3331 15.1557 15.9893C12.3081 18.8369 7.69126 18.8369 4.84369 15.9893C1.99611 13.1417 1.99611 8.52492 4.84369 5.67735C7.12567 3.39537 10.5426 2.94267 13.2755 4.3169L14.5333 3.05905C14.7121 2.8803 14.9809 2.82683 15.2144 2.92357Z"
      fill="#215DC4"
    />
  </svg>
);

type FileUploadProps = {
  fileList: Array<any>;
  setFileList: React.Dispatch<React.SetStateAction<Array<any>>>;
  attachmentType: AttachmentType;
  fullWidth?: boolean;
  acceptDelete?: boolean;
  draggerProps?: DraggerProps;
  onAfterChange?: (files: Array<any>) => void;
};
const FileUpload = (props: FileUploadProps) => {
  const { messages } = useIntl();

  const dispatch = useDispatch();
  const {
    fileList,
    setFileList,
    attachmentType,
    fullWidth = false,
    acceptDelete = false, // Dùng để quyết định xem có call API xóa ở DB không
    draggerProps,
    onAfterChange,
  } = props;
  const [modalProps, setModalProps] = useState<AppModalProps>();

  const handleUploadChange: UploadProps['onChange'] = ({ file, fileList }) => {
    const response = [];
    fileList.map(
      (item) => item.status === 'done' && response.push(item.response || item),
    );
    if (response.length === fileList.length) {
      setFileList(response);
      onAfterChange?.(response);
      return;
    }
    setFileList((prevList) => {
      const existFile = prevList.find((item) => item.uid === file.uid);
      if (existFile) {
        return fileList.map((item) =>
          item.uid === file.uid
            ? { ...item, percent: file.percent, status: file.status }
            : item.response || item,
        );
      } else {
        // Thêm file mới vào đầu danh sách
        return [file, ...prevList];
      }
    });
  };
  const handleRemove = (file) => {
    setModalProps((pre) => ({
      ...pre,
      open: true,
      title: messages['common.submit'] as string,
      children: (
        <AppText>
          Bạn có chắc chắn muốn xóa tệp <strong>{`${file?.name} `}</strong>
          không?
        </AppText>
      ),
      okText: messages['common.agree'] as string,
      cancelText: messages['common.cancel'] as string,
      onOk: async () => {
        setModalProps((pre) => ({ ...pre, confirmLoading: true }));
        if (acceptDelete) {
          onRemoveFile(file?.uid);
        }
        setFileList((prevList) =>
          prevList.filter((item) => item.uid !== file.uid),
        );
        setModalProps((pre) => ({
          ...pre,
          open: false,
          confirmLoading: false,
        }));
      },
      onClosable() {
        setModalProps((pre) => ({ ...pre, open: false }));
      },
      onCancel() {
        setModalProps((pre) => ({ ...pre, open: false }));
      },
    }));
  };

  const handleCustomRequest = async (options: any) => {
    const { onSuccess, onError, file, onProgress } = options;

    const res: any = await dispatch(
      onUploadFile(file, attachmentType, (realPercent) => {
        const percent = realPercent - 1;
        onProgress({ percent });
      }),
    );
    if (res) {
      const { id, fileName, url } = res;
      const extension = getFileExtension(fileName);
      const typeUpload = attachmentType;
      const newFile = createImageJson(id, url, fileName, extension, typeUpload);
      onSuccess(newFile);
    } else {
      onError('error');
      setFileList((prevList) =>
        prevList.map((item) =>
          item.uid === file.uid ? { ...item, status: 'error' } : item,
        ),
      );
    }
  };

  const handleDownloadFile = async (item: any) => {
    const fileId = item?.uid;
    const res: any = await dispatch(onDownloadFile(fileId));
    if (res) {
      const fileName = item?.name;
      const url = window.URL.createObjectURL(new Blob([res.data]));
      const link = document.createElement('a');
      link.href = url;
      link.setAttribute('download', `${fileName}`);
      document.body.appendChild(link);
      link.click();
    }
  };

  const handleRetryUpload = async (file: any) => {
    const attachmentType = AttachmentType.IMG_INVENTORY;
    const res: any = await dispatch(
      onUploadFile(file.originFileObj, attachmentType, (percent) => {
        setFileList((prevList) =>
          prevList.map((item) =>
            item.uid === file.uid
              ? { ...item, percent, status: 'uploading' }
              : item,
          ),
        );
      }),
    );

    if (res) {
      const { id, fileName, url } = res;
      const extension = getFileExtension(fileName);
      const typeUpload = attachmentType;
      const newFile = createImageJson(id, url, fileName, extension, typeUpload);
      setFileList((prevList) =>
        prevList.map((item) =>
          item.uid === file.uid
            ? { ...item, completed: true, status: 'done' }
            : item,
        ),
      );
      return newFile;
    } else {
      setFileList((prevList) =>
        prevList.map((item) =>
          item.uid === file.uid ? { ...item, status: 'error' } : item,
        ),
      );
    }
  };

  return (
    <Row gutter={[16, 16]}>
      <AppModalV3 {...modalProps} />
      <Col xs={24} md={fullWidth ? 24 : fileList.length === 0 ? 24 : 12}>
        <Dragger
          className={styles.app_dragger}
          multiple
          accept=".jpg,.jpeg,.png,.pdf,.docx,.xlsx,application/vnd.openxmlformats-officedocument.wordprocessingml.document"
          fileList={fileList}
          onChange={handleUploadChange}
          customRequest={handleCustomRequest}
          showUploadList={false} // Hide default list
          disabled={fileList?.length >= (draggerProps?.maxCount || 999)}
          {...draggerProps}
        >
          <Image
            src={UploadIcon.src}
            width={36}
            height={36}
            alt=""
            style={{ width: '36px', height: '36px' }}
          />
          <AppParagraph>
            <p className="upload-text mb-0">
              {messages['common.noteDragFile'] as string}
            </p>
            <p className="upload-text mb-0">
              {messages['common.attachedFilesHint1'] as string}{' '}
              {messages['common.attachedFilesHint2'] as string}
            </p>
          </AppParagraph>
        </Dragger>
      </Col>
      <Col xs={24} md={fullWidth ? 24 : 12} hidden={fileList.length === 0}>
        <div className={styles.app_dragger_list_wrapper}>
          <List
            style={{ paddingRight: fileList?.length > 1 && '8px' }}
            className={styles.app_dragger_list}
            itemLayout="horizontal"
            dataSource={fileList}
            locale={{ emptyText: 'No files uploaded yet' }}
            renderItem={(item) => {
              const fileName = item?.name;
              return (
                <List.Item
                  className={`${item.status !== 'uploading' ? 'list-item' : ''}`}
                  actions={[
                    <Flex key={1} gap={8} justify="center" align="center">
                      {item.status !== 'error' && (
                        <Flex
                          style={{
                            width: 32,
                            height: 32,
                            alignItems: 'center',
                            justifyContent: 'center',
                          }}
                          className="progress-circle"
                        >
                          <Progress
                            percent={item.percent}
                            type="circle"
                            size={24}
                          />
                        </Flex>
                      )}

                      {item.status !== 'uploading' && (
                        <Button
                          className="delete-button"
                          style={{ width: 32, height: 32, borderRadius: '50%' }}
                          key={item.uid}
                          icon={<DeleteIcon />}
                          onClick={() => handleRemove(item)}
                          size="small"
                        />
                      )}
                      {item.status === 'error' && (
                        <ErrorIcon onClick={() => handleRetryUpload(item)} />
                      )}
                    </Flex>,
                  ]}
                >
                  <List.Item.Meta
                    title={
                      <Row gutter={[8, 8]} align={'middle'} wrap={false}>
                        <Col flex={'32px'}>
                          <Image
                            width={32}
                            height={32}
                            src={getExtensionFileIcon(fileName)}
                            alt={``}
                          />
                        </Col>
                        <Col flex={'auto'}>
                          <a
                            onClick={() => handleDownloadFile?.(item)}
                            className={'limit-text limit-text-1'}
                            title={fileName}
                            style={{ color: '#121111' }}
                          >
                            {fileName}
                          </a>
                        </Col>
                      </Row>
                    }
                  />
                </List.Item>
              );
            }}
          />
        </div>
      </Col>
    </Row>
  );
};

export default FileUpload;

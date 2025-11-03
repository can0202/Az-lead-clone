import Dragger from 'antd/lib/upload/Dragger';
import { useIntl } from 'react-intl';
import { Button, Col, Image, List, Row } from 'antd';
import { useDispatch } from 'react-redux';
import { DraggerProps } from 'antd/es/upload';

import { getExtensionFileIcon } from 'utils/FileHelper';
import UploadIcon from 'assets/icon/download_pro.svg';
import { onDownloadFile } from 'redux/actions/Files';
import AppParagraph from 'components/atoms/AppPharagraph';

import styles from './style.module.scss';

type PropsTypes = {
  handleRemoveFile?: (e: any) => void;
  handleCustomRequest?: (info: any) => void;
  disabled?: boolean;
  maxCount?: number;
  fileList: Array<any>;
  md?: number;
};
const AppDraggerUploadVertical = (props: PropsTypes & DraggerProps) => {
  const dispatch = useDispatch();
  const { messages } = useIntl();
  const {
    handleRemoveFile,
    handleCustomRequest,
    disabled,
    maxCount = 10,
    fileList,
    md,
  } = props;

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

  return (
    <>
      <Row gutter={[10, 8]}>
        <Col xs={24} md={md ? md : fileList?.length > 0 && 12}>
          <Dragger
            className={styles.app_dragger}
            onRemove={handleRemoveFile}
            customRequest={handleCustomRequest}
            disabled={disabled}
            fileList={fileList}
            multiple
          >
            <Image
              src={UploadIcon.src}
              alt=""
              style={{ width: '36px', height: '36px' }}
              preview={false}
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
        {fileList?.length > 0 && (
          <Col xs={24} md={md ? md : 12} className={styles.app_dragger_col}>
            <div
              className={styles.app_dragger_list_wrapper}
              style={{
                border: `${fileList?.length > 0 && '1px dashed #CED3D9'}`,
              }}
            >
              <List
                className={styles.app_dragger_list}
                style={{ paddingRight: fileList?.length > 1 && '8px' }}
                size="small"
                bordered
                dataSource={fileList}
                renderItem={(file: any) => {
                  const fileName = file?.name ?? '';
                  return (
                    <List.Item
                      actions={
                        disabled
                          ? null
                          : [
                              <Button
                                key="delete"
                                icon={
                                  <svg
                                    xmlns="http://www.w3.org/2000/svg"
                                    width="20"
                                    height="20"
                                    viewBox="0 0 20 20"
                                    fill="none"
                                  >
                                    <path
                                      fill-rule="evenodd"
                                      clip-rule="evenodd"
                                      d="M4.55806 4.55855C4.80214 4.31447 5.19786 4.31447 5.44194 4.55855L10 9.1166L14.5581 4.55855C14.8021 4.31447 15.1979 4.31447 15.4419 4.55855C15.686 4.80262 15.686 5.19835 15.4419 5.44243L10.8839 10.0005L15.4419 14.5585C15.686 14.8026 15.686 15.1984 15.4419 15.4424C15.1979 15.6865 14.8021 15.6865 14.5581 15.4424L10 10.8844L5.44194 15.4424C5.19786 15.6865 4.80214 15.6865 4.55806 15.4424C4.31398 15.1984 4.31398 14.8026 4.55806 14.5585L9.11612 10.0005L4.55806 5.44243C4.31398 5.19835 4.31398 4.80262 4.55806 4.55855Z"
                                      fill="#121111"
                                    />
                                  </svg>
                                }
                                onClick={() => handleRemoveFile(file)}
                                type="link"
                                danger
                              />,
                            ]
                      }
                    >
                      <Row gutter={[8, 8]} align={'middle'} wrap={false}>
                        <Col>
                          <Image
                            width={32}
                            height={32}
                            src={getExtensionFileIcon(fileName)}
                            alt={`${fileName}`}
                            preview={false}
                          />
                        </Col>
                        <Col flex={'auto'}>
                          <a
                            onClick={() => handleDownloadFile?.(file)}
                            className={'limit-text limit-text-1'}
                            title={fileName}
                            style={{ color: '#121111' }}
                          >
                            {fileName}
                          </a>
                        </Col>
                      </Row>
                    </List.Item>
                  );
                }}
              />
            </div>
          </Col>
        )}
      </Row>
    </>
  );
};

export default AppDraggerUploadVertical;

import Dragger from 'antd/lib/upload/Dragger';
import { useIntl } from 'react-intl';
import { DraggerProps } from 'antd/es/upload';
import { Button, Col, List, Row, message } from 'antd';
import styled from 'styled-components';
import Image from 'next/image';

import UploadIcon from 'assets/icon/download_pro.svg';
import FileRender from 'components/atoms/FileRender';

import styles from './style.module.scss';

type PropsTypes = {
  fileList: Array<any>;
  handleRemoveFile?: (e: any) => void;
  handleCustomRequest: (info: any) => void;
  disabled?: boolean;
  maxCount?: number;
};

const PharagraphText = styled.p`
  margin: 0px;
  font-size: 14px;
  font-weight: 400;
  line-height: 20px;
  color: #5e6368;
`;
const AppDraggerUpload = (props: PropsTypes & DraggerProps) => {
  const { messages } = useIntl();
  const {
    handleRemoveFile,
    handleCustomRequest,
    disabled,
    maxCount = 10,
    fileList,
  } = props;

  return (
    <Row gutter={[10, 16]}>
      <Col xs={24} md={fileList?.length > 0 && 12}>
        <Dragger
          className={styles.app_dragger}
          maxCount={maxCount}
          onRemove={handleRemoveFile}
          customRequest={handleCustomRequest}
          // beforeUpload={handleBeforeUpload}
          disabled={disabled}
          fileList={fileList}
        >
          <Image
            src={UploadIcon.src}
            alt=""
            style={{ marginBottom: 8 }}
            width={36}
            height={36}
          />
          <PharagraphText>Kéo thả hoặc tải tệp lên tại đây</PharagraphText>
          <PharagraphText>
            Tải file lên có định dạng .XLS, .XLSX.
          </PharagraphText>
          <PharagraphText>
            Dung lượng file tải lên tối đa 20MB. File tải lên phải đúng với mẫu
            mặc định.
          </PharagraphText>
        </Dragger>
      </Col>

      <Col xs={24} md={12}>
        {fileList.length > 0 && (
          <List
            className={styles.app_dragger_list}
            size="small"
            bordered
            dataSource={fileList}
            renderItem={(file: any) => {
              const fileName = file?.name ?? '';
              return (
                <List.Item
                  actions={[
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
                  ]}
                >
                  <FileRender fileName={fileName} />
                </List.Item>
              );
            }}
          />
        )}
      </Col>
    </Row>
  );
};

export default AppDraggerUpload;

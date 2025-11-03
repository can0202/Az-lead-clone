import { Button, Col, Image, List, Row } from 'antd';
import React from 'react';

import { getExtensionFileIcon } from 'utils/FileHelper';
import imgTrash from 'assets/image/TrashImg.png';

import AppTypo from '../AppTypo';
import styles from './style.module.scss';

type PropsTypes = {
  fileList: any;
  handleRemoveFile?: (e: any) => void;
};

const AppItemFileView = (props: PropsTypes) => {
  const { fileList, handleRemoveFile } = props;
  return (
    <>
      {fileList?.length > 0 && (
        <List
          className={styles.app_dragger_list}
          size="small"
          bordered
          dataSource={fileList}
          renderItem={(file: any) => {
            const fileName = file.fileName;
            return (
              <List.Item>
                <Row gutter={[8, 8]} align={'middle'}>
                  <Col>
                    <Image
                      width={36}
                      height={36}
                      src={getExtensionFileIcon(file?.extension)}
                      alt={`${fileName}`}
                      preview={false}
                    />
                  </Col>
                  <Col flex={'auto'}>
                    <AppTypo variant="p-md-reg">{fileName}</AppTypo>
                  </Col>
                </Row>
              </List.Item>
            );
          }}
        />
      )}
    </>
  );
};

export default AppItemFileView;

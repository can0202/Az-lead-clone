import { Col, Row } from 'antd';
import { useDispatch } from 'react-redux';

import IntlMessages from '@crema/utility/IntlMessages';
import AppText from 'components/atoms/AppText';
import FileRender from 'components/atoms/FileRender';
import { onDownloadFile } from 'redux/actions/Files';
import AppTypo from 'components/atoms/AppTypo';

import styles from './style.module.scss';

type Props = {
  fileAttachments: Array<any>;
};
const FileAttachmentDisplay = (props: Props) => {
  const { fileAttachments } = props;

  const dispatch = useDispatch();

  const handleDownloadFile = async (item: any) => {
    const fileId = item?.id;
    const res: any = await dispatch(onDownloadFile(fileId));
    if (res) {
      const fileName = item?.fileName;
      const url = window.URL.createObjectURL(new Blob([res.data]));
      const link = document.createElement('a');
      link.href = url;
      link.setAttribute('download', `${fileName}`);
      document.body.appendChild(link);
      link.click();
    }
  };
  return (
    <Row gutter={[0, 8]} className={styles.file_attachment_display}>
      <Col xs={24}>
        <AppTypo variant="h5">
          <IntlMessages id="common.attachedFiles" />
        </AppTypo>
      </Col>
      <Col xs={24}>
        {fileAttachments?.length > 0 ? (
          <div className="file-list">
            <div className="file-list-container">
              {fileAttachments?.map((item: any, index: any) => {
                const fileName = item?.fileName ?? '';
                return (
                  <div
                    className="file-item"
                    onClick={() => handleDownloadFile(item)}
                    key={index}
                  >
                    <FileRender fileName={fileName} />
                  </div>
                );
              })}
            </div>
          </div>
        ) : (
          <AppText type="secondary" ellipsis>
            Chưa có tệp đính kèm
          </AppText>
        )}

        {/* <div
          className="file-attachment-container"
          style={{
            overflow: 'auto',
            maxHeight: '146px',
          }}
        >
          {fileAttachments?.length > 0 ? (
            fileAttachments?.map((item: any, index: any) => {
              const fileName = item?.fileName ?? '';
              return (
                <div
                  key={index}
                  onClick={() => handleDownloadFile(item)}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    width: '100%',
                    padding: '4px 16px',
                  }}
                >
                  <FileRender fileName={fileName} />
                </div>
              );
            })
          ) : (
            <AppText type="secondary" ellipsis style={{ padding: '4px 16px' }}>
              Chưa có tệp đính kèm
            </AppText>
          )}
        </div> */}
      </Col>
    </Row>
  );
};

export default FileAttachmentDisplay;

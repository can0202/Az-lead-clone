import { Col, Row } from 'antd';
import { useEffect, useState } from 'react';

import UploadCCCD from 'components/molecules/UploadCCCD';
import { AttachmentType } from 'shared/constants/AppVariables';
import { loadState, saveState } from 'utils/LocalStore';
import FileUpload from 'components/molecules/FileUpload';

import styles from './upload.module.scss';

type UploadCardProps = {
  type: AttachmentType;
  fileList: Array<any>;
  setFileList: any;
  setDisabled: React.Dispatch<React.SetStateAction<boolean>>;
};
export const UploadCard = (props: UploadCardProps) => {
  const { type, fileList, setFileList, setDisabled } = props;
  const handleAfterUpload = (files: Array<any>) => {
    const accountFileAttachments = loadState('accountFileAttachments') || {};
    let newFiles = {};
    switch (type) {
      case AttachmentType.EMPLOYEE_ID_CARD_FRONT:
        newFiles = {
          ...accountFileAttachments,
          EMPLOYEE_ID_CARD_FRONT: files,
        };
        break;
      case AttachmentType.EMPLOYEE_ID_CARD_BACK:
        newFiles = {
          ...accountFileAttachments,
          EMPLOYEE_ID_CARD_BACK: files,
        };
        break;
    }
    saveState('accountFileAttachments', newFiles);

    const filesAfterChange = loadState('accountFileAttachments') || {};
    const { EMPLOYEE_ID_CARD_FRONT = [], EMPLOYEE_ID_CARD_BACK = [] } =
      filesAfterChange;
    setDisabled(
      !EMPLOYEE_ID_CARD_FRONT.length || !EMPLOYEE_ID_CARD_BACK.length,
    );
  };
  return (
    <UploadCCCD
      attachmentType={type}
      className={styles.upload_drop_zone}
      maxCount={1}
      fileList={fileList}
      setFileList={setFileList}
      onAfterChange={handleAfterUpload}
    />
  );
};
type UploadIDCardProps = {
  setDisabled: React.Dispatch<React.SetStateAction<boolean>>;
};

const UploadIDCard = (props: UploadIDCardProps) => {
  const { setDisabled } = props;
  const [idCardFront, setIdCardFront] = useState([]);
  const [idCardBack, setIdCardBack] = useState([]);
  useEffect(() => {
    const accountFileAttachments = loadState('accountFileAttachments') || {};
    const { EMPLOYEE_ID_CARD_FRONT = [], EMPLOYEE_ID_CARD_BACK = [] } =
      accountFileAttachments;
    setIdCardFront(EMPLOYEE_ID_CARD_FRONT);
    setIdCardBack(EMPLOYEE_ID_CARD_BACK);
    setDisabled(
      !EMPLOYEE_ID_CARD_FRONT.length || !EMPLOYEE_ID_CARD_BACK.length,
    );
  }, []);

  return (
    <Row gutter={[12, 12]}>
      <Col xs={24} md={12}>
        <p style={{ color: '#121111', fontWeight: 500, marginBottom: 8 }}>
          Tải lên mặt trước CCCD <span style={{ color: 'red' }}>*</span>
        </p>
        <UploadCard
          type={AttachmentType.EMPLOYEE_ID_CARD_FRONT}
          fileList={idCardFront}
          setFileList={setIdCardFront}
          setDisabled={setDisabled}
        />
      </Col>
      <Col xs={24} md={12}>
        <p style={{ color: '#121111', fontWeight: 500, marginBottom: 8 }}>
          Tải lên mặt sau CCCD <span style={{ color: 'red' }}>*</span>
        </p>
        <UploadCard
          type={AttachmentType.EMPLOYEE_ID_CARD_BACK}
          fileList={idCardBack}
          setFileList={setIdCardBack}
          setDisabled={setDisabled}
        />
      </Col>
    </Row>
  );
};
export default UploadIDCard;

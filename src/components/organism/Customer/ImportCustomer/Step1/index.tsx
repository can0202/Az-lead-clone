import { Col, Row } from 'antd';
import { useIntl } from 'react-intl';
import { Dispatch, SetStateAction } from 'react';

import AppButton from 'components/atoms/AppButton';
import { AppModalProps } from 'components/molecules/AppModalV3';
import AppLoader from '@crema/components/AppLoader';
import AppText from 'components/atoms/AppText';
import FileUploadImportCustomer from 'components/molecules/FileUploadImportCustomer';

import styles from '../style.module.scss';
import useStep1 from './useStep1';

type PropsTypes = {
  fileList: any[];
  setFileList: Dispatch<SetStateAction<any[]>>;
  handleChangeModalProps: (value: AppModalProps) => void;
};
const Step1 = (props: PropsTypes) => {
  const { messages } = useIntl();
  const { fileList, setFileList } = props;
  const { loading, handleExportExcel } = useStep1();

  return (
    <Row gutter={[0, 8]} className={styles.upload_file_excel}>
      {loading && <AppLoader />}
      <Col xs={24}>
        <AppText strong>
          {messages['common.uploadFileImport'] as string}
          <span style={{ color: 'red' }}>*</span>
        </AppText>
        <ul>
          <li>
            &#x2022;
            <AppText type="secondary" style={{ marginLeft: 4 }}>
              {messages['common.validUploadFileXLSX'] as string}
            </AppText>
          </li>
          <li>
            &#x2022;
            <AppText type="secondary" style={{ marginLeft: 4 }}>
              {messages['common.validUploadFileSize'] as string}
            </AppText>
          </li>
          <li>
            &#x2022;
            <AppText type="secondary" style={{ marginLeft: 4 }}>
              {messages['common.validUploadFile'] as string}
            </AppText>{' '}
            <AppButton type="link" onClick={handleExportExcel}>
              {messages['common.here'] as string}
            </AppButton>
          </li>
        </ul>
      </Col>
      <Col xs={24}>
        <FileUploadImportCustomer
          fileList={fileList}
          setFileList={setFileList}
        />
      </Col>
    </Row>
  );
};

export default Step1;

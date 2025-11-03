import { Col, Row } from 'antd';
import { useIntl } from 'react-intl';

import AppButton from 'components/atoms/AppButton';
import AppDraggerUpload from 'components/molecules/AppDraggerUpload';
import AppLoader from '@crema/components/AppLoader';
import { AppModalProps } from 'components/molecules/AppModalV3';
import AppText from 'components/atoms/AppText';

import styles from '../style.module.scss';
import useStep1 from './useStep1';

type PropsTypes = {
  info: any;
  handleChangeModalProps: (modalProps: AppModalProps) => void;
};
const Step1 = (props: PropsTypes) => {
  const { messages } = useIntl();
  const { info, handleChangeModalProps } = props;
  const {
    loading,
    handleRemoveFile,
    handleExportExcel,
    handleCustomRequest,
    fileList,
    disableDragger,
  } = useStep1(info, handleChangeModalProps);

  return (
    <Row gutter={[16, 16]} className={styles.upload_file_excel}>
      {loading && <AppLoader />}
      <Col xs={24}>
        <p style={{ marginBottom: '8px', fontWeight: '500' }}>
          {messages['common.uploadFileImport'] as string}
          <span style={{ color: 'red' }}>*</span>
        </p>
        <div>
          <AppText type="secondary">Bạn có thể lấy file mẫu</AppText>{' '}
          <AppButton type="link" onClick={handleExportExcel}>
            {messages['common.here'] as string}
          </AppButton>
        </div>
      </Col>
      <Col xs={24}>
        <AppDraggerUpload
          disabled={disableDragger}
          handleRemoveFile={handleRemoveFile}
          handleCustomRequest={handleCustomRequest}
          fileList={fileList}
        />
      </Col>
    </Row>
  );
};

export default Step1;

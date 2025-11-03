import { Space } from 'antd';

import UploadFileNote from './UploadFileNote';
import styles from './upload.module.scss';
import UploadIDCard from './UploadIDCard';

type UploadFileProps = {
  setDisabled: React.Dispatch<React.SetStateAction<boolean>>;
};

const UploadFile = (props: UploadFileProps) => {
  const { setDisabled } = props;
  return (
    <Space direction="vertical" size={16} className={styles.upload_container}>
      <UploadFileNote />
      <UploadIDCard setDisabled={setDisabled} />
    </Space>
  );
};

export default UploadFile;

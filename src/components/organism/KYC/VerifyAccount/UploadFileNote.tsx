import { List, Space, Typography } from 'antd';
import { useIntl } from 'react-intl';

import AppText from 'components/atoms/AppText';
import AppCard from 'components/atoms/AppCard';
import IntlMessages from '@crema/utility/IntlMessages';
import AppList from 'components/molecules/AppList';

import styles from './upload.module.scss';
const dataSource = [
  'Ảnh phải rõ ràng, không mờ.',
  'Tất cả các thông tin trên giấy tờ (như tên, ngày sinh, số ID) phải dễ đọc.',
  'Tất cả các cạnh của tài liệu phải nằm trong khung.',
  'Đảm bảo không có vật gì che khuất các phần quan trọng của tài liệu.',
];

const UploadFileNote = () => {
  return (
    <AppCard className={styles.upload_note_card}>
      <Space direction="vertical" size={12}>
        <Typography.Title level={5}>
          <IntlMessages id="common.uploadPhotoOfDocuments" />
        </Typography.Title>
        <AppList
          className={styles.upload_note_list}
          size="small"
          dataSource={dataSource}
          renderItem={(item) => <List.Item>{`• ${item}`}</List.Item>}
        />
      </Space>
    </AppCard>
  );
};

export default UploadFileNote;

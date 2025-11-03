import { List, Space, Typography } from 'antd';

import AppCard from 'components/atoms/AppCard';
import IntlMessages from '@crema/utility/IntlMessages';
import AppList from 'components/molecules/AppList';

import styles from './faceauthen.module.scss';
const dataSource = [
  'Đảm bảo camera ở độ cao phù hợp để khuôn mặt được nhận diện rõ.',
  'Thực hiện trong môi trường có đủ ánh sáng.',
  'Cần rõ mắt, miệng, không rung mờ.',
  'Không đeo khẩu trang, kính râm hoặc che mặt.',
];

const FaceAuthenticationNote = () => {
  return (
    <AppCard className={styles.upload_note_card}>
      <Space direction="vertical" size={12}>
        <Typography.Title level={5}>
          <IntlMessages id="common.faceAuthenticationNote" />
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

export default FaceAuthenticationNote;

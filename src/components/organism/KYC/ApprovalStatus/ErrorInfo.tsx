import { Card, Space } from 'antd';

import AppText from 'components/atoms/AppText';

import styles from './index.module.scss';

const ErrroInfo = ({ error }: { error: string }) => {
  return (
    <Card className={styles.error_card}>
      <Space size={12} direction="vertical">
        <AppText>
          Vui lòng kiểm tra và cung cấp lại thông tin xác thực để hoàn thiện thủ
          tục xác thực tài khoản.
        </AppText>
        {error && (
          <div
            style={{ color: '#D92938', fontWeight: 500 }}
            dangerouslySetInnerHTML={{
              __html: error.replace(/\n/g, '<br/>'),
            }}
          />
        )}
      </Space>
    </Card>
  );
};

export default ErrroInfo;

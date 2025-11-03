import { Card, Flex, Space } from 'antd';
import { useSelector } from 'react-redux';
import { AppState } from '@auth0/auth0-react';

import AppText from 'components/atoms/AppText';

import styles from './index.module.scss';

const RegisterInfo = () => {
  const { currentUser } = useSelector<AppState, AppState['auth']>(
    ({ auth }) => auth,
  );
  return (
    <Card className={styles.register_info_card}>
      <Space direction="vertical" style={{ width: '100%' }} size={12}>
        <Flex>
          <AppText className={styles.title}>Thông tin đăng ký</AppText>
        </Flex>
        <Flex justify="space-between">
          <AppText type="secondary">Họ và tên</AppText>
          <AppText strong>{currentUser?.name || '-'}</AppText>
        </Flex>
        <Flex justify="space-between">
          <AppText type="secondary">Email</AppText>
          <AppText strong>{currentUser?.email || '-'}</AppText>
        </Flex>
        <Flex justify="space-between">
          <AppText type="secondary">Ngày sinh</AppText>
          <AppText strong>{currentUser?.birthday || '-'}</AppText>
        </Flex>
        <Flex justify="space-between">
          <AppText type="secondary">Số CCCD</AppText>
          <AppText strong>{currentUser?.personalId || '-'}</AppText>
        </Flex>
        <Flex justify="space-between">
          <AppText type="secondary">Ngày cấp CCCD</AppText>
          <AppText strong>{currentUser?.createdDatePersonalId || '-'}</AppText>
        </Flex>
      </Space>
    </Card>
  );
};

export default RegisterInfo;

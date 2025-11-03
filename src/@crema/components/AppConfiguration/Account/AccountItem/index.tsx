import { Col, Image, Row } from 'antd';
import AppCard from 'components/atoms/AppCard';
import EmptyAvatar from 'assets/profile/empty-avatar.svg';
import styles from './index.module.scss';
import AppText from 'components/atoms/AppText';
import AppTypo from 'components/atoms/AppTypo';

type AccountItemProps = {
  item: any;
};
const AccountItem = (props: AccountItemProps) => {
  const { item } = props;
  const avatar = item?.employee?.avatar;
  const workspace = item?.employee?.name ?? '';
  const position = item?.position?.name ?? '';
  const department = item?.department?.name ?? '';
  return (
    <AppCard className={styles.account_item}>
      <Row gutter={[0, 12]}>
        <Col xs={24}>
          <Image
            src={avatar ?? EmptyAvatar.src}
            alt=""
            width={56}
            height={56}
            preview={false}
            style={{ borderRadius: '50%' }}
          />
        </Col>
        <Col xs={24}>
          <Row gutter={[0, 4]}>
            <Col xs={24}>
              <AppTypo variant="p-md-med">{`${workspace}`}</AppTypo>
            </Col>
            <Col xs={24}>
              <p
                style={{ color: '#5E6368', fontWeight: 400, marginBottom: 0 }}
              >{`${position}`}</p>
            </Col>
            <Col xs={24}>
              <p
                style={{ color: '#5E6368', fontWeight: 400, marginBottom: 0 }}
              >{`${department}`}</p>
            </Col>
          </Row>
        </Col>
      </Row>
    </AppCard>
  );
};
export default AccountItem;

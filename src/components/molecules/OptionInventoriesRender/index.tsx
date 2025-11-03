import { Col, Image, Row } from 'antd';

import EmptyAvatar from 'assets/profile/empty-avatar.svg';
import AppText from 'components/atoms/AppText';

import styles from './style.module.scss';
type OptionRenderProps = {
  option: any;
  avatar?: boolean;
};
const OptionInventoriesRender = (props: OptionRenderProps) => {
  const { option, avatar = true } = props;
  const renderItem = () => {
    if (option?.data?.value == '-1') {
      return (
        <Col flex={'auto'}>
          <p className={styles.label}>{`${option?.data?.label || '-'}`}</p>
        </Col>
      );
    }
    if (avatar) {
      return (
        <>
          <Col flex={'44px'}>
            <Image
              style={{ borderRadius: '50%' }}
              src={option?.data?.emoji || EmptyAvatar?.src}
              alt={`${option?.data?.label}`}
              width={36}
              height={36}
              preview={false}
            />
          </Col>
          <Col flex={'auto'}>
            <p className={styles.label}>
              {option?.data?.label || option?.data?.productCode}
            </p>
            <AppText ellipsis className={styles.value}>
              {option?.data?.value || '-'}
            </AppText>
          </Col>
        </>
      );
    } else {
      return (
        <Col flex={'auto'}>
          <p
            className={styles.label}
          >{`${option?.data?.value} - ${option?.data?.label}`}</p>
        </Col>
      );
    }
  };
  return (
    <Row
      align={'middle'}
      style={{ width: '100%' }}
      gutter={[16, 8]}
      wrap={false}
    >
      {renderItem()}
    </Row>
  );
};

export default OptionInventoriesRender;

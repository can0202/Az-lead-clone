import { Card, Col, Row } from 'antd';
import clsx from 'clsx';

import AppTypo from 'components/atoms/AppTypo';
import AppButton from 'components/atoms/AppButton';
import IntlMessages from '@crema/utility/IntlMessages';
import AppControlAction from 'components/atoms/AppControlAction';

import styles from './style.module.scss';

type PropsTypes = {
  title: string;
  total: number;
  type: 'duplicate' | 'error' | 'success' | 'total';
  loading?: boolean;
  handleClick?: (type: any) => void;
  activeCard?: any;
  handleDownload?: (type: any) => void;
};
const RecordInfo = (props: PropsTypes) => {
  const {
    title,
    total,
    type,
    loading,
    handleClick,
    activeCard,
    handleDownload,
  } = props;
  return (
    <Card
      loading={loading}
      title={<span className="limit-text limit-text-1 title">{title}</span>}
      className={clsx({
        [styles['record_info_card']]: true,
        [styles[type]]: true,
        [styles[activeCard === type ? 'active' : '']]: true,
      })}
      onClick={handleClick}
    >
      <Row gutter={[12, 0]} align={'middle'} justify={'space-between'}>
        <Col xs={20} style={{ textAlign: 'left' }}>
          <AppTypo variant="p-xl-semi">{total}</AppTypo>
        </Col>
        <Col
          xs={4}
          style={{
            textAlign: 'right',
            display: 'flex',
            justifyContent: 'flex-end',
          }}
        >
          <AppButton
            type="link"
            onClick={(e) => {
              e.stopPropagation();
              handleDownload?.(type);
            }}
          >
            <AppControlAction variant="downloadBlue" />
          </AppButton>
        </Col>
      </Row>
    </Card>
  );
};

export default RecordInfo;

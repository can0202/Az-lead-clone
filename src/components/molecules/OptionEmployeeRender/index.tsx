import { Col, Row, Tooltip } from 'antd';
import { memo } from 'react';

import AppText from 'components/atoms/AppText';

import styles from './style.module.scss';
import AvatarRender from '../AvatarRender';
type OptionRenderProps = {
  option: any;
  isFilter?: boolean;
};
const OptionEmployeeRender = (props: OptionRenderProps) => {
  const { option, isFilter = false } = props;

  const value = option?.value;
  const avatar = option?.data?.avatar;
  const label = option?.data?.label ?? '-';
  const description = `${option?.data?.codeDisplay} - ${option?.data?.position?.name} - ${option?.data?.department?.name}`;
  const isDisabled = option?.data?.hasLeftDepartment && !isFilter;
  if (value === '-1') {
    return (
      <Row
        align={'middle'}
        style={{ width: '100%' }}
        gutter={[16, 8]}
        wrap={false}
        className={isDisabled ? 'disabled' : ''}
      >
        <Col flex={'auto'} style={{ padding: '8px 12px' }}>
          <span className={styles.label}>{label}</span>
        </Col>
      </Row>
    );
  }
  return (
    <Row
      align={'middle'}
      style={{ width: '100%' }}
      gutter={[16, 8]}
      wrap={false}
      className={isDisabled ? 'disabled' : ''}
    >
      <Col flex={'44px'}>
        <AvatarRender avatar={avatar} name={label} size={36} />
      </Col>
      <Col flex={'auto'}>
        <p className={styles.label}>{label}</p>
        <Tooltip title={description}>
          <AppText ellipsis className={styles.value}>
            {description}
          </AppText>
        </Tooltip>
      </Col>
    </Row>
  );
};

export default memo(OptionEmployeeRender);

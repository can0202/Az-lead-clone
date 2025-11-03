import { Col, Row, Slider } from 'antd';

import AppProgressPercent from '../AppProgressPercent';
import styles from './style.module.scss';

type ProgressProps = {
  percent: number;
  setPercent: (value: number) => void;
  color?: string;
  onChangeComplete?: (value: number) => void;
};

const AppProgressBar = (props: ProgressProps) => {
  const { percent, setPercent, color, onChangeComplete } = props;
  return (
    <Row gutter={[10, 10]} style={{ width: '90%' }}>
      <Col xs={20}>
        <Slider
          className={styles.slider}
          min={0}
          max={100}
          onChangeComplete={onChangeComplete}
          onChange={(e) => {
            setPercent(e);
          }}
          value={Number(percent) ?? 0}
        />
      </Col>
      <Col xs={4}>
        <AppProgressPercent percent={percent} />
      </Col>
    </Row>
  );
};

export default AppProgressBar;

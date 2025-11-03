import { Card, Col, Row } from 'antd';

import RadialPolarChart from 'components/atoms/AppChart/RadialPolarChart';

import ChartLegend from './ChartLegend';

type PropsType = {
  title?: string;
};
const AppRadioChartCard = (props: PropsType) => {
  const { title = 'Số lượng khách hàng' } = props;
  return (
    <Card title={title}>
      <Row>
        <Col xs={24} md={12}>
          <ChartLegend />
        </Col>
        <Col xs={24} md={12}>
          <RadialPolarChart />
        </Col>
      </Row>
    </Card>
  );
};

export default AppRadioChartCard;

import { Col, Row } from 'antd';

import AppTypo from 'components/atoms/AppTypo';

type PropsType = {
  title?: string;
  data?: any;
};
const ChartLegend = (props: PropsType) => {
  const { title = 'Dự án CRM', data } = props;
  const initData = [
    {
      value: 1048,
      name: 'Mình',
      progress: 48,
      color: '#1890ff',
    },
    {
      value: 735,
      name: 'Đang thực hiện',
      progress: 73,
      color: '#2fc25b',
    },
    {
      value: 580,
      name: 'Đã hoàn chỉnh',
      progress: 58,
      color: '#facc14',
    },
  ];
  return (
    <Row gutter={[0, 16]} align={'middle'}>
      <Col xs={24}>
        <AppTypo variant="h3">{title}</AppTypo>
      </Col>
    </Row>
  );
};

export default ChartLegend;

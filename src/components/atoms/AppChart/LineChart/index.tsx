import React from 'react';
import ReactEcharts from 'echarts-for-react';
import { Col, Row } from 'antd';

import AppCard from 'components/atoms/AppCard';
import IntlMessages from '@crema/utility/IntlMessages';
import AppParagraph from 'components/atoms/AppPharagraph';

import styles from './index.module.scss';
type PropsType = {
  series?: Array<any>;
};
const LineChart = (props: PropsType) => {
  const { series } = props;
  const option = {
    xAxis: {
      type: 'category',
      data: ['01-01', '01-02', '01-03', '01-04', '01-05', '01-06', '01-07'],
      axisLine: {
        onZero: false,
        lineStyle: {
          color: '#E80054',
        },
      },
    },
    yAxis: {
      type: 'value',
    },

    series: [
      {
        data: [200, 932, 901, 934, 1290, 1330, 1320],
        type: 'line',
        smooth: true,
      },
    ],
  };
  return (
    <AppCard className={styles.line_chart}>
      <Row gutter={[8, 8]}>
        <Col xs={24}>
          <AppParagraph
            style={{ textAlign: 'center', fontSize: '16px', fontWeight: '500' }}
          >
            <IntlMessages id="common.realEstateGrowthChart" />
          </AppParagraph>
        </Col>
        <Col xs={24}>
          <ReactEcharts option={option} opts={{ renderer: 'svg' }} />
        </Col>
      </Row>
    </AppCard>
  );
};

export default LineChart;

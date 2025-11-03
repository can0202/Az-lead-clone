import React from 'react';
import ReactEcharts from 'echarts-for-react';

export interface IPropsDoughnutChart {
  result: {
    value: string;
    name: string;
  }[];
  total: number;
}

const DoughnutChart = ({ result, total }: IPropsDoughnutChart) => {
  const option = {
    color: ['#BDBDBD', '#F5EEA3', '#89B9FC', '#8BDCA2', '#F0808E'],
    tooltip: {
      trigger: 'item',
    },
    textStyle: {
      fontWeight: 'bold',
    },
    legend: {
      type: 'scroll',
      orient: 'vertical',
      right: 0,
      top: 'center',
      bottom: 'center',
      textStyle: {
        fontSize: '14px',
      },
      show: false,
    },
    series: [
      {
        type: 'pie',
        radius: ['40%', '60%'],
        avoidLabelOverlap: false,

        padAngle: 5,
        itemStyle: {
          borderRadius: 8,
          borderWidth: 10,
        },
        label: {
          show: false,
          position: 'center',
        },
        labelLine: {
          show: false,
        },
        data: result,
      },
    ],
    graphic: [
      {
        type: 'text',
        left: 'center',
        top: 124,
        style: {
          text: 'Tổng',
          textAlign: 'center',
          fill: '#121111',
          fontSize: 16,
        },
      },
      {
        type: 'text',
        left: 'center',
        top: 150,
        style: {
          text: total,
          textAlign: 'center',
          fill: '#121111',
          fontSize: 28,
          fontWeight: 'bold',
        },
      },
    ],
  };
  return <ReactEcharts option={option} opts={{ renderer: 'svg' }} />;
};

export default DoughnutChart;

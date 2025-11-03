import React from 'react';
import ReactEcharts from 'echarts-for-react';

const ColumnVerticalChart = () => {
  const option = {
    tooltip: {
      trigger: 'axis',
      axisPointer: {
        type: 'shadow',
      },
    },
    legend: {},
    grid: {
      left: '3%',
      right: '4%',
      bottom: '3%',
      containLabel: true,
    },
    xAxis: {
      type: 'value',
      boundaryGap: [0, 0.01],
    },
    yAxis: {
      type: 'category',
      data: ['Brazil', 'Indonesia', 'USA', 'India', 'China', 'World'],
    },
    series: [
      {
        type: 'bar',
        data: [18203, 23489, 29034, 104970, 131744, 630230],
      },
    ],
  };
  return <ReactEcharts option={option} opts={{ renderer: 'svg' }} />;
};

export default ColumnVerticalChart;

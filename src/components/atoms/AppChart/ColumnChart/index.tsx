import React from 'react';
import ReactEcharts from 'echarts-for-react';
type PropsType = {
  series: Array<any>;
};
const ColumnChart = (props: PropsType) => {
  const { series } = props;

  const legendNames = series?.map((item) => item.name);

  const xAxisData = [];
  for (let i = 0; i < 10; i++) {
    xAxisData.push('Class' + i);
  }
  const option = {
    legend: {
      data: legendNames,
      left: 'center',
      top: 'bottom',
    },
    brush: {
      toolbox: ['rect', 'polygon', 'lineX', 'lineY', 'keep', 'clear'],
      xAxisIndex: 0,
    },
    toolbox: {
      feature: {
        magicType: {
          type: ['stack'],
        },
        dataView: {},
      },
    },
    tooltip: {},
    xAxis: {
      data: xAxisData,
      name: 'X Axis',
      axisLine: { onZero: true },
      splitLine: { show: false },
      splitArea: { show: false },
    },
    yAxis: {},
    grid: {
      bottom: 100,
    },
    series: series,
  };
  return <ReactEcharts option={option} opts={{ renderer: 'svg' }} />;
};

export default ColumnChart;

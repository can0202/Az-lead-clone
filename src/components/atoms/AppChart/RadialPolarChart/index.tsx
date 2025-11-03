import ReactEcharts from 'echarts-for-react';
const RadialPolarChart = () => {
  const option = {
    polar: {
      radius: [30, '50%'],
    },
    radiusAxis: {
      max: 4,
      show: true,
    },
    angleAxis: {
      type: 'category',
      data: ['a', 'b', 'c', 'd'],
      startAngle: 75,
    },
    tooltip: {},
    series: {
      itemStyle: {
        borderWidth: 2,
      },
      type: 'bar',
      data: [4, 4, 4, 2],
      coordinateSystem: 'polar',
      label: {
        show: false,
        position: 'middle',
        formatter: '{b}: {c}',
      },
    },
    animation: false,
  };
  return <ReactEcharts option={option} opts={{ renderer: 'svg' }} />;
};

export default RadialPolarChart;

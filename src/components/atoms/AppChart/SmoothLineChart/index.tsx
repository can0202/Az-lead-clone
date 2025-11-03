import React from 'react';
import ReactEcharts from 'echarts-for-react';

type PropsType = {
  option: any;
  loading?: boolean;
};
const SmoothLineChart = (props: PropsType) => {
  const { option, loading = false } = props;
  return (
    <ReactEcharts
      option={option}
      opts={{ renderer: 'svg' }}
      showLoading={loading}
      loadingOption={{
        text: '',
        color: '#215DC4',
        textColor: '#000',
        strokeWidth: 3,
        width: 3,
        maskColor: 'rgba(255, 255, 255, 0.8)',
        zlevel: 0,
      }}
    />
  );
};

export default SmoothLineChart;

import React from 'react';
import ReactEcharts from 'echarts-for-react';
type PropsType = {
  data: Array<any>;
};

export type NightingaleChartItem = {
  value: string;
  name: string;
  itemStyle: { color: string };
};

const NightingaleChart = (props: PropsType) => {
  const { data } = props;
  const total = data.reduce(
    (total: number, item: any) => total + +item.value,
    0,
  );
  const option = {
    tooltip: {
      trigger: 'item',
    },
    visualMap: {
      show: false,
      min: 80,
      max: 600,
      inRange: {
        colorLightness: [0, 1],
      },
    },
    series: [
      {
        name: 'Trạng thái khách hàng',
        type: 'pie',
        radius: ['10%', '55%'],
        center: ['50%', '50%'],
        data: data.sort(function (a, b) {
          return a.value - b.value;
        }),
        roseType: 'radius',
        label: {
          color: '#121111',
          formatter: '{d}% {b}',
        },
        labelLine: {
          lineStyle: {
            color: '#121111',
          },
          smooth: 0.2,
          length: 10,
          length2: 20,
        },
        itemStyle: {
          borderRadius: [0, 0, 4, 4],
        },
        animationType: 'scale',
        animationEasing: 'elasticOut',
        animationDelay: function () {
          return Math.random() * 200;
        },
      },
    ],
    graphic: [
      {
        type: 'text',
        top: '5%',
        left: 'center',
        style: {
          text: `{normal|Tổng: }{bold|${total}}`,
          rich: {
            normal: {
              fontSize: 16,
              fontWeight: 'normal',
              fill: '#121111',
            },
            bold: {
              fontSize: 20,
              fontWeight: 'bold',
              fill: '#121111',
            },
          },
          textAlign: 'center',
        },
      },
    ],
  };

  return <ReactEcharts option={option} opts={{ renderer: 'svg' }} />;
};

export default NightingaleChart;

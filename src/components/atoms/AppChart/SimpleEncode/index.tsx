import React from 'react';
import ReactECharts from 'echarts-for-react';

type Props = {
  data: Array<any>;
};

const SimpleEncodeChart = (props: Props) => {
  const { data } = props;

  const seriesData = data.map((item, index) => {
    return {
      name: item.name,
      type: 'bar',
      data: item?.value,
      itemStyle: item.itemStyle?.color,
      label: {
        show: true,
        position: 'right',
        formatter: ({ value }) => `${value}%`,
      },
    };
  });

  const option = {
    tooltip: {
      trigger: 'item',
      formatter: (params: any) => {
        return `
        <div class="status_chart_tooltip">
          <p style="font-size: 12px;margin-bottom:0px">Trạng thái khách hàng</p>
          <div style='display:flex;align-items:center;gap:8px;justify-content:space-between;width:100%'>
          <div class='content_chart'><span class='dot_chart' style='font-size:12px;background-color:${params.color}'></span><p style='margin-bottom:0;color:#121111'>${params.seriesName}</p></div>
          <p class="value_chart">${params.value}</p>
          </div>
        </div>
      `;
      },
    },
    legend: {
      data: data?.map((item) => item.name),
      bottom: 0,
      icon: 'circle',
      textStyle: {
        fontSize: 12,
      },
    },
    grid: {
      left: '2%',
      top: '5%',
      bottom: '20%',
    },
    xAxis: {},
    yAxis: {
      type: 'category',
      show: false,
      axisLabel: {
        margin: 10,
      },
    },
    series: seriesData,
    media: [
      {
        query: { maxWidth: 768 }, // Khi màn hình nhỏ hơn 768px (Mobile)
        option: {
          grid: { bottom: '25%' }, // Giảm khoảng cách dưới
          xAxis: { axisLabel: { fontSize: 10 } }, // Nhỏ chữ lại
        },
      },
    ],
  };

  return <ReactECharts option={option} />;
};

export default SimpleEncodeChart;

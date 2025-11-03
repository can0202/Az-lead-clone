import React from 'react';
import ReactECharts from 'echarts-for-react';

type PropsType = {
  data: Array<any>;
};

const BarChart = (props: PropsType) => {
  const { data } = props;
  const seriesData = data.map((item, index) => {
    const rowData = new Array(data?.length).fill(0);
    rowData[index] = item?.value;
    return {
      name: item.name,
      type: 'bar',
      stack: 'total',
      data: rowData,
      itemStyle: item.itemStyle,
    };
  });

  const option = {
    tooltip: {
      trigger: 'item',
      formatter: (params: any) => {
        return `
        <div class="status_chart_tooltip">
          <p style="font-size: 12px;margin-bottom:8px">Biểu đồ thống kê công việc</p>
          <div style='display:flex;align-items:center;gap:8px;justify-content:space-between;width:100%'>
          <div class='content_chart'><span class='dot_chart' style='font-size:12px;background-color:${params.color}'></span><p style='margin-bottom:0;color:#121111'>${params.seriesName}</p></div>
          <p class="value_chart">${params.value}</p>
          </div>
        </div>
      `;
      },
    },
    grid: {
      left: '5%',
      right: '0%',
      top: '5%', // Giảm khoảng cách trên
      bottom: '20%',
    },
    xAxis: {
      type: 'category',
      data: [],
    },
    yAxis: {
      type: 'value',
      boundaryGap: [0, 0.4], // Giữ lại boundaryGap nếu cần
      min: 0, // Giá trị nhỏ nhất là 0
      max: 800, // Giá trị lớn nhất là 800
      interval: 100, // Khoảng cách giữa các giá trị
      axisLabel: {
        formatter: '{value}', // Hiển thị số trực tiếp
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
    series: seriesData,
    media: [
      {
        query: { maxWidth: 768 }, // Khi màn hình nhỏ hơn 768px (Mobile)
        option: {
          grid: { bottom: '25%', left: '10%' }, // Giảm khoảng cách dưới
          xAxis: { axisLabel: { fontSize: 10 } }, // Nhỏ chữ lại
        },
      },
    ],
  };

  return <ReactECharts option={option} opts={{ renderer: 'svg' }} />;
};

export default BarChart;

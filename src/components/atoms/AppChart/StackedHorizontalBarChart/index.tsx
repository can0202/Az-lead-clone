import React from 'react';
import ReactECharts from 'echarts-for-react';

import label from '@atlaskit/icon/glyph/label';

import styles from './style.module.scss';

type PropsType = {
  data: Array<any>;
};

const StackedHorizontalBarChart = (props: PropsType) => {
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
      right: '0%',
      top: '10%', // Giảm khoảng cách trên
      bottom: '15%',
    },
    xAxis: {
      type: 'value',
      boundaryGap: [0],
    },
    yAxis: {
      type: 'category',
      data: [],
    },
    series: seriesData,
  };

  return <ReactECharts option={option} style={{ width: '100%' }} />;
};

export default StackedHorizontalBarChart;

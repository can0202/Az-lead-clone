import { Card } from 'antd';

import ColumnChart from 'components/atoms/AppChart/ColumnChart';

const WorkProgress = () => {
  const data1 = [];
  const data2 = [];
  const data3 = [];
  for (let i = 0; i < 10; i++) {
    data1.push(+(Math.random() * 2).toFixed(2));
    data2.push(+(Math.random() * 5).toFixed(2));
    data3.push(+(Math.random() + 0.3).toFixed(2));
  }
  const emphasisStyle = {
    itemStyle: {
      shadowBlur: 10,
      shadowColor: 'rgba(0,0,0,0.3)',
    },
  };
  const series = [
    {
      name: 'Vượt tiến độ',
      type: 'bar',
      stack: 'one',
      emphasis: emphasisStyle,
      data: data1,
    },
    {
      name: 'Đúng hạn',
      type: 'bar',
      stack: 'one',
      emphasis: emphasisStyle,
      data: data2,
      itemStyle: {
        color: '#2fc25b',
      },
    },
    {
      name: 'Quá hạn',
      type: 'bar',
      stack: 'two',
      emphasis: emphasisStyle,
      data: data3,
      itemStyle: {
        color: '#BD2126',
      },
    },
  ];
  return (
    <Card title="Tiến độ hoàn thành công việc">
      <ColumnChart series={series} />
    </Card>
  );
};

export default WorkProgress;

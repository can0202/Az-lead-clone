import { Col, Row } from 'antd';
import { memo, useEffect, useState } from 'react';
import { useDispatch } from 'react-redux';
import dayjs from 'dayjs';

import AppCard from 'components/atoms/AppCard';
import AppParagraph from 'components/atoms/AppPharagraph';
import IntlMessages from '@crema/utility/IntlMessages';
import SmoothLineChart from 'components/atoms/AppChart/SmoothLineChart';
import { onGetInventoriesGrowth } from 'redux/actions/Dashboard';
import AppNotFound from 'components/molecules/AppNotFound';
import { getDateTimeString } from 'utils/DateHelper';
import { dateTimeFormat } from 'shared/constants/AppConst';
import AppTypo from 'components/atoms/AppTypo';
import AppLoader from '@crema/components/AppLoader';

import styles from './index.module.scss';

interface IProps {
  params: any;
}

const RealEstateGrowthChart = ({ params }: IProps) => {
  const dispatch = useDispatch();
  const [dates, setDates] = useState<string[]>([]);
  const [values, setValues] = useState<string[]>([]);
  const [total, setTotal] = useState(0);
  const [loading, setLoading] = useState(false);

  const option = {
    color: ['#215DC4'],
    tooltip: {
      trigger: 'axis',
      axisPointer: {
        type: 'line',
      },
      formatter: (params: any) => {
        let tooltipContent = `<p style="margin-bottom:8px;">${params[0].axisValue}</p>`;
        params.forEach((item: any) => {
          tooltipContent += `
            <div style="display:flex;align-items:center;width: 200px;color: #121111;margin-bottom:4px;">
            <span style="display:inline-block;width:8px;height:8px;background-color:${item.color};margin-right:5px;border-radius:50%;"></span>
            <p style="margin:0;">${item.seriesName}</p>
            <span style="margin-left:auto;font-weight:600">${item.data}</span>
            </div>
          `;
        });

        return tooltipContent;
      },
    },
    legend: {
      type: 'scroll',
      orient: 'vertical',
      bottom: 0,
    },
    grid: {
      left: '6%',
      right: '0%',
      top: '5%',
      bottom: '20%',
    },
    xAxis: [
      {
        type: 'category',
        axisTick: {
          alignWithLabel: true,
        },
        axisLine: {
          onZero: false,
          lineStyle: {
            color: '#121111',
          },
        },
        axisLabel: {
          formatter: (value) =>
            dayjs(value, dateTimeFormat[0]).format(dateTimeFormat[3]),
        },
        data: dates,
      },
    ],
    yAxis: [
      {
        type: 'value',
        boundaryGap: [0, 1],
        min: 0, // Giá trị nhỏ nhất là 0
        max: 15, // Giá trị lớn nhất là 800
        interval: 3, // Khoảng cách giữa các giá trị
        axisLabel: {
          formatter: '{value}', // Hiển thị số trực tiếp
        },
      },
    ],
    series: [
      {
        name: 'Thêm mới',
        type: 'line',
        smooth: true,
        emphasis: {
          focus: 'series',
          itemStyle: {
            opacity: 1,
          },
        },

        data: values,
      },
    ],
    media: [
      {
        query: { maxWidth: 768 }, // Khi màn hình nhỏ hơn 768px (Mobile)
        option: {
          // legend: { show: false }, // Ẩn legend
          grid: { bottom: '20%', left: '10%' }, // Giảm khoảng cách dưới
          xAxis: { axisLabel: { fontSize: 10 } }, // Nhỏ chữ lại
        },
      },
    ],
  };

  const fetchDashboardStatistics = async (params: any) => {
    setLoading(true);
    const res: any = await dispatch(onGetInventoriesGrowth(params));
    setLoading(false);
    const data = res?.result[0]?.dataCustomers?.value;
    setDates(data?.map((item) => item?.createdDate));
    setValues(data?.map((item) => item?.recordCount));
    setTotal(res?.total);
  };

  useEffect(() => {
    fetchDashboardStatistics(params);
  }, [params]);

  return (
    <AppCard className={styles.real_estate_growth_card}>
      <Row gutter={[8, 8]} style={{ height: '100%' }}>
        <Col xs={24}>
          <Row
            align={'middle'}
            justify={'space-between'}
            wrap={false}
            gutter={[0, 8]}
            className={styles.doughnut_chart_header}
          >
            <Col className={styles.doughnut_chart_title}>
              <AppTypo variant="p-lg-semi">
                <IntlMessages id="common.realEstateGrowthChart" />
              </AppTypo>
            </Col>
            <Col flex={'100px'} className={styles.doughnut_chart_total}>
              <AppTypo variant="p-lg-semi">
                Tổng <span style={{ color: '#316585' }}>{total || 0}</span>
              </AppTypo>
            </Col>
          </Row>
        </Col>
        <Col xs={24} style={{ height: 'calc(100% - 30px)' }}>
          {loading ? (
            <AppLoader />
          ) : (
            <>
              {!dates?.length && !values?.length ? (
                <AppNotFound />
              ) : (
                <SmoothLineChart option={option} />
              )}
            </>
          )}
        </Col>
      </Row>
    </AppCard>
  );
};

export default memo(RealEstateGrowthChart);

import { Col, Row } from 'antd';
import { useEffect, useState } from 'react';
import { useDispatch } from 'react-redux';
import dayjs from 'dayjs';

import AppCard from 'components/atoms/AppCard';
import IntlMessages from '@crema/utility/IntlMessages';
import SmoothLineChart from 'components/atoms/AppChart/SmoothLineChart';
import { onGetCustomersGrowth } from 'redux/actions/Dashboard';
import { dateTimeFormat } from 'shared/constants/AppConst';
import AppNotFound from 'components/molecules/AppNotFound';
import AppTypo from 'components/atoms/AppTypo';
import AppLoader from '@crema/components/AppLoader';
import { media } from '@atlaskit/primitives/dist/types';

import styles from './style.module.scss';

interface IProps {
  params: any;
}

const CustomerGrowthChartByCustomerSource = ({ params }: IProps) => {
  const colors = ['#215DC4', '#F07600', '#32D57E', '#D92938', '#F0C164'];
  const dispatch = useDispatch();
  const [dates, setDates] = useState<string[]>([]);
  const [data, setData] = useState<any[]>([]);
  const [total, setTotal] = useState(null);
  const [loading, setLoading] = useState(false);

  const option = {
    color: colors,
    tooltip: {
      trigger: 'axis',
      axisPointer: {
        type: 'line',
      },
      formatter: (params: any) => {
        const total = params.reduce(
          (total: number, item: any) => total + item.data,
          0,
        );
        let tooltipContent = `<p style="margin-bottom:8px;">${params[0].axisValue}</p>`;
        tooltipContent += `<strong style="display:flex;align-items:center;justify-content:space-between;color: #121111;margin-bottom:4px;">Tổng<span>${total}</span></strong>`;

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
      bottom: 0,
    },
    grid: {
      left: '5%',
      right: '0%',
      top: '5%', // Giảm khoảng cách trên
      bottom: '25%',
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
      },
    ],
    series: data?.map((item: any) => ({
      name: item?.name,
      type: 'line',
      smooth: true,
      emphasis: {
        focus: 'series',
      },
      data: item.data,
    })),
    media: [
      {
        query: { maxWidth: 768 }, // Khi màn hình nhỏ hơn 768px (Mobile)
        option: {
          // legend: { show: false }, // Ẩn legend
          grid: { bottom: '35%', left: '10%' }, // Giảm khoảng cách dưới
          xAxis: { axisLabel: { fontSize: 10 } }, // Nhỏ chữ lại
        },
      },
    ],
  };

  const fetchGrowthChartByCustomer = async (params: any) => {
    setLoading(true);
    const res: any = await dispatch(onGetCustomersGrowth(params));
    setLoading(false);
    const newData = res?.result?.map((item: any) => ({
      name: item?.name,
      data: item?.dataCustomers?.value?.map((value) => value?.recordCount),
    }));

    const newDates = res?.result[0]?.dataCustomers?.value?.map(
      (item: any) => item?.createdDate,
    );
    setTotal(res?.total || 0);
    setDates(newDates);
    setData(newData);
  };

  useEffect(() => {
    fetchGrowthChartByCustomer(params);
  }, [params]);

  return (
    <AppCard className={styles.customer_growth_card}>
      <Row gutter={[0, 8]} style={{ height: '100%' }}>
        <Col xs={24}>
          <Row
            gutter={[0, 8]}
            align={'middle'}
            justify={'space-between'}
            wrap={false}
          >
            <Col className={styles.customer_growth_title}>
              <AppTypo variant="p-lg-semi">
                <IntlMessages id="common.customerGrowthChartByCustomerSource" />
              </AppTypo>
            </Col>
            <Col flex={'100px'} className={styles.customer_growth_total}>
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
              {!!data?.length ? (
                <SmoothLineChart option={option} />
              ) : (
                <AppNotFound />
              )}
            </>
          )}
        </Col>
      </Row>
    </AppCard>
  );
};

export default CustomerGrowthChartByCustomerSource;

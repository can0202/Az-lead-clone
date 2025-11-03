import { Col, Row } from 'antd';
import { useIntl } from 'react-intl';
import { useEffect, useState } from 'react';
import { useDispatch } from 'react-redux';
import dayjs from 'dayjs';

import DoughnutChart, {
  IPropsDoughnutChart,
} from 'components/atoms/AppChart/DoughnutChart';
import IntlMessages from '@crema/utility/IntlMessages';
import AppSelectLoadMore from 'components/atoms/AppSelectLoadMore';
import { onGetProjects } from 'redux/actions/Project';
import { pageSize } from 'shared/constants/AppConst';
import { onGetTasksStatistics } from 'redux/actions/Dashboard';
import AppCard from 'components/atoms/AppCard';
import AppTypo from 'components/atoms/AppTypo';
import BarChart from 'components/atoms/AppChart/BarChart';
import AppLoader from '@crema/components/AppLoader';

import OptionRender from '../OptionRender';
// eslint-disable-next-line import/order
import AppNotFound from '../AppNotFound';

// import './index.scss';
import styles from './style.module.scss';

interface IProps {
  params: any;
}

const AppDoughnutChartCard = ({ params: paramsHeader }: IProps) => {
  const dispatch = useDispatch();
  const { messages } = useIntl();
  const [value, setValue] = useState();
  const [data, setData] = useState<IPropsDoughnutChart>();
  const [total, setTotal] = useState(0);
  const [loading, setLoading] = useState(false);
  const [projectSearchParams, _setProjectSearchParams] = useState({
    page: 1,
    pageSize: pageSize.LOAD_MORE,
    isLoadMore: true,
    isAlphabet: true,
    viewMode: true,
  });

  const fetchDashboardStatistics = async (params: any) => {
    setLoading(true);
    const res: any = await dispatch(onGetTasksStatistics(params));
    setLoading(false);
    const result = res?.result.map((item) => ({
      value: item.data.value,
      name: item.name,
    }));
    setTotal(res?.total);
    setData({
      result,
      total: res?.total,
    });
  };

  useEffect(() => {
    fetchDashboardStatistics({
      ...paramsHeader,
      projectCode: value,
      fromDate: dayjs(paramsHeader?.fromDate).format('YYYY-MM-DD'),
      toDate: dayjs(paramsHeader?.toDate).format('YYYY-MM-DD'),
    });
  }, [paramsHeader, value]);

  return (
    <AppCard className={styles.doughnut_chart}>
      <Row gutter={[0, 8]} style={{ height: '100%' }}>
        <Col xs={24}>
          <Row
            align={'middle'}
            justify={'space-between'}
            className={styles.doughnut_chart_header}
          >
            <Col className={styles.doughnut_chart_title}>
              <AppTypo variant="p-lg-semi">
                <IntlMessages id="common.taskStatisticsChart" />
              </AppTypo>
              <AppSelectLoadMore
                onGetOptions={onGetProjects}
                searchParams={projectSearchParams}
                placeholder={messages['common.allProject'] as string}
                value={value}
                onChange={(value) => setValue(value)}
                optionRender={(option) => (
                  <OptionRender option={option} avatar={false} />
                )}
                suffixIcon={
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="20"
                    height="20"
                    viewBox="0 0 20 20"
                    fill="none"
                  >
                    <path
                      fillRule="evenodd"
                      clipRule="evenodd"
                      d="M3.69213 7.09327C3.91677 6.83119 4.31133 6.80084 4.57341 7.02548L10 11.6768L15.4266 7.02548C15.6887 6.80084 16.0832 6.83119 16.3079 7.09327C16.5325 7.35535 16.5022 7.74991 16.2401 7.97455L10.4067 12.9745C10.1727 13.1752 9.82731 13.1752 9.59326 12.9745L3.75992 7.97455C3.49784 7.74991 3.46749 7.35535 3.69213 7.09327Z"
                      fill="#121111"
                    />
                  </svg>
                }
              />
            </Col>
            <Col className={styles.doughnut_chart_total}>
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
              {!data?.total ? (
                <AppNotFound />
              ) : (
                <BarChart data={data?.result} />
              )}
            </>
          )}
        </Col>
      </Row>
    </AppCard>
  );
};

export default AppDoughnutChartCard;

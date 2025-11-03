import { Col, Row } from 'antd';
import { useEffect, useState } from 'react';

import AppParagraph from 'components/atoms/AppPharagraph';
import IntlMessages from '@crema/utility/IntlMessages';
import NightingaleChart, {
  NightingaleChartItem,
} from 'components/atoms/AppChart/NightingaleChart';
import AppCard from 'components/atoms/AppCard';
import { onGetCustomerStatus } from 'redux/actions/Dashboard';
import AppNotFound from 'components/molecules/AppNotFound';
import StackedHorizontalBarChart from 'components/atoms/AppChart/StackedHorizontalBarChart';
import AppTypo from 'components/atoms/AppTypo';
import SimpleEncodeChart from 'components/atoms/AppChart/SimpleEncode';
import AppLoader from '@crema/components/AppLoader';

import styles from './index.module.scss';

interface IProps {
  params: any;
}

const CustomerStatus = ({ params: paramsHeader }: IProps) => {
  const [data, setData] = useState<Array<NightingaleChartItem>>([]);
  const [total, setTotal] = useState(0);
  const [loading, setLoading] = useState(false);
  const fetchCustomerStatistics = async (params: any) => {
    setLoading(true);
    const res: any = await onGetCustomerStatus(params);
    setLoading(false);
    const result: Array<any> = res?.result || [];
    const data: Array<NightingaleChartItem> = result.map((item: any) => {
      return {
        value: item?.value || 0,
        name: item?.name || '',
        itemStyle: {
          color: '#' + item?.color,
        },
      };
    });
    setTotal(res?.total || 0);
    setData(data);
  };

  useEffect(() => {
    fetchCustomerStatistics(paramsHeader);
  }, [paramsHeader]);

  return (
    <AppCard className={styles.customer_status_card}>
      <Row align={'middle'} style={{ height: '100%' }}>
        <Col xs={24}>
          <Row gutter={[0, 16]} align={'middle'} justify={'space-between'}>
            <Col className={styles.customer_status_title}>
              <AppTypo variant="p-lg-semi">
                <IntlMessages id="common.customerStatus" />
              </AppTypo>
            </Col>
            <Col className={styles.customer_status_total}>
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
            <>{!!total ? <SimpleEncodeChart data={data} /> : <AppNotFound />}</>
          )}
        </Col>
      </Row>
    </AppCard>
  );
};

export default CustomerStatus;

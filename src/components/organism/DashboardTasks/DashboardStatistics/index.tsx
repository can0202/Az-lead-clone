import { useEffect, useState } from 'react';
import { useDispatch } from 'react-redux';
import { Col, Image, Row, Skeleton, Tooltip } from 'antd';
import { useIntl } from 'react-intl';
import { useRouter } from 'next/navigation';

import { onGetDashboardStatistics } from 'redux/actions/Dashboard';
import AppCard from 'components/atoms/AppCard';
import dollar from 'assets/icon/dollar.svg';
import employee from 'assets/icon/employee.svg';
import BoxMinimalistic from 'assets/icon/BoxMinimalistic.svg';
import customer from 'assets/icon/customer.svg';
import cart from 'assets/icon/cart.svg';
import bag from 'assets/icon/bag.svg';
import AppText from 'components/atoms/AppText';

import styles from './style.module.scss';

import './index.scss';

interface IDataStatistics {
  totalCustomers: string;
  totalEmployees: string;
  totalInCartInventories: string;
  totalInCartPrice: string;
  totalInventories: string;
  totalTasks: string;
}

type TotalCardProps = {
  item?: {
    label: string;
    value: string;
    icon?: any;
    href?: string;
  };
  loading?: boolean;
};
export const TotalCard = (props: TotalCardProps) => {
  const router = useRouter();
  const { item, loading = true } = props;

  return (
    <AppCard
      className={styles.total_card}
      onClick={() => {
        if (item?.href) {
          router.push(item?.href);
        }
      }}
    >
      <Row gutter={[0, 8]}>
        <Col span={24} style={{ textAlign: 'left' }}>
          {loading ? (
            <Skeleton.Button
              active
              size="small"
              style={{ width: '150px', height: '18px', marginBottom: 4 }}
            />
          ) : (
            <Row
              gutter={[4, 0]}
              align={'middle'}
              className={styles.total_card_label}
              wrap={false}
            >
              <Col>
                <Image
                  src={item.icon}
                  loading="lazy"
                  width={24}
                  height={24}
                  alt={item.label}
                  preview={false}
                />
              </Col>
              <Col style={{ overflow: 'hidden' }}>
                <Tooltip title={item?.label}>
                  <AppText ellipsis>{item?.label}</AppText>
                </Tooltip>
              </Col>
            </Row>
          )}
        </Col>
        <Col span={24} style={{ textAlign: 'left' }}>
          {loading ? (
            <Skeleton.Button active size="small" style={{ width: '150px' }} />
          ) : (
            <Tooltip title={item?.value}>
              <AppText ellipsis className={styles.total_card_value}>
                {item?.value || 0}
              </AppText>
            </Tooltip>
          )}
        </Col>
      </Row>
    </AppCard>
  );
};

const DashboardStatistics = () => {
  const dispatch = useDispatch();
  const [data, setData] = useState<IDataStatistics>();
  const { messages } = useIntl();

  const items = [
    {
      label: messages['common.realEstateTotal'] as string,
      value: data?.totalInventories,
      icon: BoxMinimalistic.src,
      href: '/product-management/products',
    },
    {
      label: messages['common.realEstateInCart'] as string,
      value: data?.totalInCartInventories,
      icon: cart.src,
      href: '/inventory-management/carts',
    },
    {
      label: messages['common.cartValue'] as string,
      value: data?.totalInCartPrice,
      icon: dollar.src,
      href: '/inventory-management/carts',
    },
    {
      label: messages['common.customerTotal'] as string,
      value: data?.totalCustomers,
      icon: customer.src,
      href: '/customer-management/customers',
    },
    {
      label: messages['common.staffTotal'] as string,
      value: data?.totalEmployees,
      icon: employee.src,
      href: '/employee-management/employees',
    },
    {
      label: messages['common.taskTotal'] as string,
      value: data?.totalTasks,
      icon: bag.src,
      href: '/task-management/tasks',
    },
  ];

  useEffect(() => {
    const fetchDashboardStatistics = async () => {
      const res: any = await dispatch(onGetDashboardStatistics());
      setData(res);
    };
    fetchDashboardStatistics();
  }, []);

  return (
    <Row gutter={[12, 12]}>
      {items?.map((item, index) => (
        <Col xs={12} sm={8} xl={4} key={index}>
          <TotalCard item={item} loading={!data} />
        </Col>
      ))}
    </Row>
  );
};

export default DashboardStatistics;

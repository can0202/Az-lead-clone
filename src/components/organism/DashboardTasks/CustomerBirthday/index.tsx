import { Col, Row } from 'antd';
import { useEffect, useState } from 'react';
import { useDispatch } from 'react-redux';
import { useIntl } from 'react-intl';

import AppText from 'components/atoms/AppText';
import IntlMessages from '@crema/utility/IntlMessages';
import AppCard from 'components/atoms/AppCard';
import { onGetBirthdaysCustomers } from 'redux/actions/Dashboard';
import FilterMode from 'components/molecules/FilterMode';
import AppCarousel from 'components/atoms/AppCarousel';
import AppNotFound from 'components/molecules/AppNotFound';
import AppTypo from 'components/atoms/AppTypo';
import AppLoader from '@crema/components/AppLoader';

import CustomerCard from './CustomerCard';
import styles from './style.module.scss';

interface IParamsBirthday {
  page: number;
  pageSize: number;
  isBirthdayToday: boolean;
}

interface IPagination {
  total: number;
  totalPages: number;
}

const CustomerBirthday = () => {
  const dispatch = useDispatch();
  const { messages } = useIntl();
  const [pagination, setPagination] = useState<IPagination>();
  const [totalToday, setTotalToday] = useState(0);
  const [totalUpcoming, setTotalUpcoming] = useState(0);
  const [dataSource, setDataSource] = useState<any>([]);
  const [params, setParams] = useState<IParamsBirthday>({
    page: 1,
    pageSize: 10,
    isBirthdayToday: true,
  });
  const [loading, setLoading] = useState(false);

  const sliders = dataSource?.map((item) => (
    <CustomerCard data={item} key={item.id} />
  ));

  const fetchBirthdaysCustomers = async (params: IParamsBirthday) => {
    setLoading(true);
    const res: any = await dispatch(onGetBirthdaysCustomers(params));
    setLoading(false);
    const data = res?.elements.map((item: any) => ({
      id: item.code,
      avatar: item.avatar?.url,
      name: item.name,
      phone: item.phone,
      date: item.dayOfBirth,
    }));
    if (params.isBirthdayToday) {
      setTotalToday(res?.total || 0);
    } else {
      setTotalUpcoming(res?.total || 0);
    }
    setPagination({
      total: res?.total || 0,
      totalPages: Math.ceil((res?.total || 0) / params.pageSize),
    });
    if (params.page > 1) {
      setDataSource([...dataSource, ...data]);
    } else setDataSource(data);
  };

  const handleChangeFilter = (value: boolean) => {
    setParams({
      ...params,
      page: 1,
      isBirthdayToday: value,
    });
  };

  const handleScrollEnd = () => {
    if (params.page < pagination?.totalPages) {
      setParams({
        ...params,
        page: params.page + 1,
      });
    }
  };

  useEffect(() => {
    fetchBirthdaysCustomers(params);
  }, [params]);

  useEffect(() => {
    // Call to get upcoming birthdays total in the first times
    (async () => {
      const res: any = await dispatch(
        onGetBirthdaysCustomers({
          ...params,
          isBirthdayToday: false,
        }),
      );
      setTotalUpcoming(res?.total || 0);
    })();
  }, []);

  return (
    <AppCard className={styles.customer_birthday}>
      <Row gutter={[0, 16]}>
        <Col xs={24} className={styles.customer_title}>
          <Row align={'middle'} justify={'space-between'} wrap={false}>
            <Col className={styles.customer_birthday_title}>
              <AppTypo variant="p-lg-semi">
                <IntlMessages id="common.customerBirthday" />
              </AppTypo>
            </Col>
            <Col>
              <FilterMode
                firstLabelId={`${messages['common.today'] as string} (${totalToday})`}
                secondLabelId={`${messages['common.upcoming'] as string} (${totalUpcoming})`}
                onChange={handleChangeFilter}
                defaultValue={params.isBirthdayToday}
              />
            </Col>
          </Row>
        </Col>
        <Col xs={24} className={styles.customer_col}>
          {!sliders?.length ? (
            <AppNotFound />
          ) : (
            <div className={styles.customer_list}>
              <div className={styles.customer_list_inner}>
                {loading ? (
                  <AppLoader />
                ) : (
                  <>
                    {dataSource?.map((item: any) => (
                      <CustomerCard data={item} key={item.id} />
                    ))}
                  </>
                )}
              </div>
            </div>
          )}
        </Col>
      </Row>
    </AppCard>
  );
};

export default CustomerBirthday;

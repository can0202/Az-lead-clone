import { Col, message, Row } from 'antd';
import { useIntl } from 'react-intl';
import { useEffect, useState } from 'react';
import dayjs, { Dayjs } from 'dayjs';
import { useDispatch } from 'react-redux';
import { RangePickerProps } from 'antd/es/date-picker';

import AppDoughnutChartCard from 'components/molecules/AppDoughnutChartCard';
import { pageSize } from 'shared/constants/AppConst';
import AppSelectLoadMore from 'components/atoms/AppSelectLoadMore';
import { onGetDepartments } from 'redux/actions/Departments';
import OptionRender from 'components/molecules/OptionRender';
import { onSearchEmployeesDetail } from 'redux/actions/Employees';
import AppDatePickerRange from 'components/atoms/AppDatePickerRange';
import OptionEmployeeRender from 'components/molecules/OptionEmployeeRender';
import { onGetDashBoardTimeSyncData } from 'redux/actions/Dashboard';
import AppTag from 'components/atoms/AppTag';

import CustomerBirthday from './CustomerBirthday';
import Rankings from './Rankings';
import DashboardStatistics from './DashboardStatistics';
import RecentActivity from './RecentActivity';
import RecentlyDiscussed from './RecentlyDiscussed';
import RealEstateGrowthChart from './RealEstateGrowthChart';
import CustomerStatus from './CustomerStatus';
import CustomerGrowthChartByCustomerSource from './CustomerGrowthChartByCustomerSource';
import styles from './style.module.scss';

export interface IParamsDashboard {
  fromDate: Dayjs;
  toDate: Dayjs;
  departments?: string[];
  createdBy?: string[];
}

const DashboardTasks = () => {
  const { messages } = useIntl();
  const dispatch = useDispatch();
  const [timeSyncData, setTimeSyncData] = useState<string>('');

  const [dates, setDates] = useState<
    [dayjs.Dayjs | null, dayjs.Dayjs | null] | null
  >(null);
  const [range, setRange] = useState<[dayjs.Dayjs | null, dayjs.Dayjs | null]>([
    null,
    null,
  ]);
  const [departmentSearchParams, setProjectSearchParams] = useState({
    page: 1,
    pageSize: pageSize.LOAD_MORE,
    isLoadMore: true,
    isAlphabet: true,
    viewMode: true,
  });
  const [employeeSearchParams, setEmployeeSearchParams] = useState({
    page: 1,
    pageSize: pageSize.LOAD_MORE,
    isLoadMore: true,
    isAlphabet: true,
    viewMode: true,
    departments: '',
  });

  const [params, setParams] = useState<IParamsDashboard>({
    fromDate: dayjs().subtract(29, 'day'), // Lấy ngày hiện tại và 29 ngày trước đó
    toDate: dayjs(),
  });

  const convertParams = {
    departments: params?.departments?.join(','),
    createdBy: params?.createdBy?.join(','),
    fromDate: dayjs(params?.fromDate).format('YYYY-MM-DD'),
    toDate: dayjs(params?.toDate).format('YYYY-MM-DD'),
  };

  const handleChangeDate = (values: any) => {
    setParams({
      ...params,
      fromDate: values ? values[0] : null,
      toDate: values ? values[1] : null,
    });
  };

  useEffect(() => {
    const fetchDashboardTimeSyncData = async () => {
      const res: any = await dispatch(onGetDashBoardTimeSyncData());
      setTimeSyncData(res);
    };
    fetchDashboardTimeSyncData();
  }, []);

  const handleCalendarChange: RangePickerProps['onCalendarChange'] = (
    values,
  ) => {
    setRange([values?.[0] || null, values?.[1] || null]);
  };
  // Vô hiệu hóa ngày
  const disabledDate = (current: dayjs.Dayjs) => {
    const today = dayjs().endOf('day');

    return current > today;
  };

  return (
    <div className="content-wrapper">
      <Row gutter={[0, 16]} className={styles.dashboard}>
        <Col xs={24}>
          <DashboardStatistics />
        </Col>
        <Col xs={24}>
          <div className={styles.statistics}>
            <Row
              gutter={[16, 16]}
              align={'middle'}
              justify={'space-between'}
              style={{ marginBottom: 16 }}
            >
              <Col className={styles.statistics_col_left}>
                <div className={styles.statistics_header}>
                  <AppDatePickerRange
                    value={[params.fromDate, params.toDate]}
                    onChange={handleChangeDate}
                    disabledDate={disabledDate}
                    onCalendarChange={handleCalendarChange}
                  />
                  <AppSelectLoadMore
                    mode="multiple"
                    onGetOptions={onGetDepartments}
                    searchParams={departmentSearchParams}
                    placeholder={messages['common.allDepartment'] as string}
                    maxTagTextLength={10}
                    onChange={(value) => {
                      setParams({
                        ...params,
                        departments: value,
                        createdBy: undefined,
                      });
                      setEmployeeSearchParams({
                        ...employeeSearchParams,
                        departments: value,
                      });
                    }}
                    optionRender={(option) => (
                      <OptionRender option={option} avatar={false} />
                    )}
                  />
                  <AppSelectLoadMore
                    mode="multiple"
                    value={params.createdBy}
                    maxTagTextLength={10}
                    onGetOptions={onSearchEmployeesDetail}
                    searchParams={employeeSearchParams}
                    placeholder={messages['common.allEmployee'] as string}
                    onChange={(value) =>
                      setParams({
                        ...params,
                        createdBy: value,
                      })
                    }
                    optionRender={(option) => (
                      <OptionEmployeeRender option={option} isFilter={true} />
                    )}
                  />
                </div>
              </Col>
              {timeSyncData && (
                <Col className={styles.statistics_col_right}>
                  <AppTag title={timeSyncData} />
                </Col>
              )}
            </Row>

            <Row gutter={[16, 16]} className={styles.statistics_chart}>
              <Col xs={24} md={12}>
                <RealEstateGrowthChart params={convertParams} />
              </Col>
              <Col xs={24} md={12}>
                <AppDoughnutChartCard params={convertParams} />
              </Col>
              <Col xs={24} md={12}>
                <CustomerGrowthChartByCustomerSource params={convertParams} />
              </Col>
              <Col xs={24} md={12}>
                <CustomerStatus params={convertParams} />
              </Col>
              <Col xs={24}>
                <Rankings params={convertParams} />
              </Col>
            </Row>
          </div>
        </Col>
        <Col xs={24}>
          <Row gutter={[16, 16]}>
            <Col xs={24}>
              <CustomerBirthday />
            </Col>
            <Col xs={24} md={12}>
              <RecentlyDiscussed />
            </Col>
            <Col xs={24} md={12}>
              <RecentActivity />
            </Col>
          </Row>
        </Col>
      </Row>
    </div>
  );
};

export default DashboardTasks;

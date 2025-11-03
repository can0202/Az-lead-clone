import { Col, Row } from 'antd';
import { useDispatch, useSelector } from 'react-redux';
import { AppState } from '@auth0/auth0-react';
import { memo, useEffect, useState } from 'react';

import AppTable from 'components/atoms/AppTable';
import AppSelect from 'components/atoms/AppSelect';
import FilterMode from 'components/molecules/FilterMode';
import AppText from 'components/atoms/AppText';
import { getOptionsByValues } from 'utils/ObjectHelper';
import { SelectOptionProps } from 'types/object';
import {
  onGetDepartmentRank,
  onGetEmployeeRank,
} from 'redux/actions/Dashboard';
import AppTypo from 'components/atoms/AppTypo';
import useResize from 'hook/useResize';

import styles from './index.module.scss';
import { IParamsDashboard } from '..';

interface IProps {
  params: any;
}

const Rankings = ({ params: paramsHeader }: IProps) => {
  const dispatch = useDispatch();
  const { categories } = useSelector<AppState, AppState['category']>(
    ({ category }) => category,
  );

  const departmentFilterTypeCat = getOptionsByValues(
    categories?.dashboardRankDepartmentFilterTypeShopCat || [],
  );

  const employeeFilterTypeCat = getOptionsByValues(
    categories?.dashboardRankEmployeeFilterTypeShopCat || [],
  );

  const [loading, setLoading] = useState(false);

  const [options, setOptions] = useState<Array<SelectOptionProps>>([]);
  const [filterValue, setFilterValue] = useState<string>('');
  const [columns, setColumns] = useState<Array<any>>([]);
  const [dataSource, setDataSource] = useState<Array<any>>([]);
  const [totalElements, setTotalElements] = useState<number>(0);

  const [searchDepartmentMode, setSearchDepartmentMode] =
    useState<boolean>(true);
  const [searchParams, setSearchParams] = useState<
    {
      page: number;
      pageSize: number;
      sortType: string;
    } & IParamsDashboard
  >({
    page: 1,
    pageSize: 10,
    sortType: '1',
    ...paramsHeader,
  });

  const isMobile = useResize(767);

  const fetchDepartmentRank = async (params: any) => {
    setLoading(true);
    const res: any = await dispatch(onGetDepartmentRank(params));
    if (res) {
      const tblLabels: Array<any> = res?.tblLabels || [];
      const columns: Array<any> = [];
      tblLabels?.map((item: any) => {
        columns.push({
          index: item.code,
          title: item.name,
          dataIndex: item.code,
          render: (value) => {
            return <AppText ellipsis>{value}</AppText>;
          },
        });
      });
      setColumns(columns);
    }
    setTimeout(() => {
      let ranks: Array<any> = res?.ranks?.content || [];
      ranks = ranks?.map((item: any, index: any) => ({
        ...item,
        key: index,
      }));

      setDataSource(ranks);
      setTotalElements(res?.ranks?.totalElements);
      setLoading(false);
    }, 200);
  };

  const fetchEmployeeRank = async (params: any) => {
    setLoading(true);
    const res: any = await dispatch(onGetEmployeeRank(params));
    if (res) {
      const tblLabels: Array<any> = res?.tblLabels || [];
      const columns: Array<any> = [];
      tblLabels?.map((item: any) => {
        columns.push({
          key: item.code,
          index: item.code,
          title: item.name,
          dataIndex: item.code,
          render: (value) => {
            return <AppText ellipsis>{value}</AppText>;
          },
        });
      });
      setColumns(columns);
    }
    setTimeout(() => {
      let ranks: Array<any> = res?.ranks.content || [];
      ranks = ranks?.map((item: any, index: any) => ({
        ...item,
        key: index,
      }));
      setDataSource(ranks);
      setLoading(false);
    }, 200);
  };

  const handleChangeSearchParams = (params: any) => {
    setSearchParams((prev) => ({ ...prev, ...params }));
  };

  const handleChangeSelect = (value: string) => {
    setFilterValue(value);
    handleChangeSearchParams({
      page: 1,
      sortType: value,
    });
  };

  const handleChangeFilterMode = (value: boolean) => {
    setSearchDepartmentMode(value);
    const options: Array<any> = value
      ? departmentFilterTypeCat
      : employeeFilterTypeCat;

    const defaultValue =
      options.find((item) => item.metadata === 'mainOption') || options[0];
    setFilterValue(defaultValue?.value);
    setOptions(options);

    handleChangeSearchParams({
      page: 1,
      sortType: defaultValue?.value,
    });
  };

  useEffect(() => {
    if (categories) {
      const dashboardRankCat: Array<any> =
        categories?.dashboardRankDepartmentSortTypeShopCat;

      const options: Array<any> = getOptionsByValues(dashboardRankCat);
      const defaultValue =
        options.find((item) => item.metadata === 'mainOption') || options[0];
      setFilterValue(defaultValue?.value);
      setOptions(options);
    }
  }, [categories]);

  useEffect(() => {
    if (searchDepartmentMode) {
      fetchDepartmentRank(searchParams);
    } else {
      fetchEmployeeRank(searchParams);
    }
  }, [searchParams]);

  useEffect(() => {
    setSearchParams((prev) => ({ ...prev, ...paramsHeader }));
  }, [paramsHeader]);

  return (
    <AppTable
      loading={loading}
      style={{ marginTop: 0, maxHeight: 666 }}
      columns={columns}
      current={searchParams.page}
      total={totalElements}
      pageSize={searchParams.pageSize}
      dataSource={dataSource}
      handleChangePage={handleChangeSearchParams}
      scroll={{
        x: 1000,
        y: isMobile ? 'calc(100% - 96px)' : 'calc(100% - 112px)',
      }}
      showResult={false}
      isPagination={false}
      isFullScreen={false}
      className={styles.table_rankings}
      leftToolbarAppend={<AppTypo variant="p-lg-semi">Bảng xếp hạng</AppTypo>}
      rightToolbarAppend={
        <Row gutter={[8, 0]} align={'middle'} justify={'end'}>
          <Col>
            <FilterMode
              firstLabelId="common.department"
              secondLabelId="common.personnel"
              onChange={handleChangeFilterMode}
              defaultValue={searchDepartmentMode}
            />
          </Col>
          <Col className={styles.select}>
            <AppSelect
              allowClear={false}
              placeholder="Chọn giá trị"
              options={options}
              value={filterValue}
              onChange={handleChangeSelect}
              prefix={
                <svg
                  style={{ display: 'flex' }}
                  xmlns="http://www.w3.org/2000/svg"
                  width="20"
                  height="20"
                  viewBox="0 0 20 20"
                  fill="none"
                >
                  <path
                    fill-rule="evenodd"
                    clip-rule="evenodd"
                    d="M18.9583 5.8335C18.9583 6.17867 18.6785 6.4585 18.3333 6.4585L1.66668 6.4585C1.3215 6.4585 1.04168 6.17867 1.04168 5.8335C1.04168 5.48832 1.3215 5.2085 1.66668 5.2085L18.3333 5.2085C18.6785 5.2085 18.9583 5.48832 18.9583 5.8335Z"
                    fill="#121111"
                  />
                  <path
                    fill-rule="evenodd"
                    clip-rule="evenodd"
                    d="M16.4583 10C16.4583 10.3452 16.1785 10.625 15.8333 10.625L4.16668 10.625C3.8215 10.625 3.54168 10.3452 3.54168 10C3.54168 9.65482 3.8215 9.375 4.16668 9.375L15.8333 9.375C16.1785 9.375 16.4583 9.65482 16.4583 10Z"
                    fill="#121111"
                  />
                  <path
                    fill-rule="evenodd"
                    clip-rule="evenodd"
                    d="M13.9583 14.1665C13.9583 14.5117 13.6785 14.7915 13.3333 14.7915L6.66668 14.7915C6.3215 14.7915 6.04168 14.5117 6.04168 14.1665C6.04168 13.8213 6.3215 13.5415 6.66668 13.5415H13.3333C13.6785 13.5415 13.9583 13.8213 13.9583 14.1665Z"
                    fill="#121111"
                  />
                </svg>
              }
            />
          </Col>
        </Row>
      }
    />
  );
};

export default memo(Rankings);

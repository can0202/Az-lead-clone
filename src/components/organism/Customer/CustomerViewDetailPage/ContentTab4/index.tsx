import { Col, Row } from 'antd';
import React from 'react';

import { pageSize } from 'shared/constants/AppConst';
import AppTable from 'components/atoms/AppTable';

import useFunc from './useFunc';
import FilterTab3 from './Fillter';
type PropsTypes = {
  record: any;
  activeValue: string;
};
const ContentTab4 = (props: PropsTypes) => {
  const { record, activeValue } = props;
  const {
    isSearchAll,
    total,
    columns,
    loading,
    dataSource,
    currentPage,
    setCurrentPage,
    handleChangeSearchParams,
  } = useFunc(record, activeValue);

  return (
    <AppTable
      dataSource={dataSource}
      columns={columns}
      loading={loading}
      current={currentPage}
      setCurrent={setCurrentPage}
      total={total}
      pageSize={pageSize.DEFAULT}
      handleChangePage={handleChangeSearchParams}
      // scroll={{ x: 1000 }}
      scroll={{ y: 'calc(-438px + 100vh)' }}
      leftToolbarAppend={
        <FilterTab3 handleChangeSearchParams={handleChangeSearchParams} />
      }
    />
  );
};

export default ContentTab4;

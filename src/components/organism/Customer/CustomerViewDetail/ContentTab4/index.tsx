import { Col, Row } from 'antd';
import React from 'react';

import { pageSize } from 'shared/constants/AppConst';
import AppTable from 'components/atoms/AppTable';
import AppNotFound from 'components/molecules/AppNotFound';
import useResize from 'hook/useResize';
import useViewportHeight from 'hook/useViewportHeight';

import useFunc from './useFunc';
import FilterTab3 from './Fillter';
type PropsTypes = {
  record: any;
  activeValue: string;
};
const ContentTab4 = (props: PropsTypes) => {
  const { record, activeValue } = props;
  const isMobile = useResize(767);
  const viewPort = useViewportHeight();
  const {
    total,
    columns,
    loading,
    dataSource,
    currentPage,
    setCurrentPage,
    handleChangeSearchParams,
    searchWithDefaultValues,
  } = useFunc(record, activeValue);

  return (
    <AppTable
      style={{ marginTop: 0 }}
      dataSource={dataSource}
      columns={columns}
      loading={loading}
      current={currentPage}
      setCurrent={setCurrentPage}
      total={total}
      pageSize={pageSize.DEFAULT}
      handleChangePage={handleChangeSearchParams}
      scroll={{
        x: 1000,
        y: !isMobile
          ? `${viewPort - 333}px`
          : Number(total) <= 20
            ? `${viewPort - 326}px`
            : `${viewPort - 380}px`,
      }}
      isFullScreen={false}
      leftToolbarAppend={
        !isMobile && (
          <FilterTab3 handleChangeSearchParams={handleChangeSearchParams} />
        )
      }
      rightToolbarAppend={
        isMobile && (
          <FilterTab3 handleChangeSearchParams={handleChangeSearchParams} />
        )
      }
      searchWithDefaultValues={searchWithDefaultValues}
    />
  );
};

export default ContentTab4;

import React from 'react';

import { pageSize } from 'shared/constants/AppConst';
import AppTable from 'components/atoms/AppTable';
import useResize from 'hook/useResize';
import useViewportHeight from 'hook/useViewportHeight';

import useFunc from './useFunc';
import Filter from '../Filter';
type PropsTypes = {
  record: any;
  activeValue: string;
};
const ContentTab2 = (props: PropsTypes) => {
  const { record, activeValue } = props;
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
  const isMobile = useResize(767);
  const viewPort = useViewportHeight();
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
      scroll={{
        x: 1000,
        y: isMobile ? `${viewPort - 330}px` : 'calc(100vh - 415px)',
      }}
      searchWithDefaultValues={searchWithDefaultValues}
      isFullScreen={false}
      leftToolbarAppend={
        !isMobile && (
          <Filter handleChangeSearchParams={handleChangeSearchParams} />
        )
      }
      rightToolbarAppend={
        isMobile && (
          <Filter handleChangeSearchParams={handleChangeSearchParams} />
        )
      }
    />
  );
};

export default ContentTab2;

import React from 'react';

import { pageSize } from 'shared/constants/AppConst';
import Fillter from 'components/organism/Customer/CustomerViewDetail/ContentTab2/Fillter';
import AppTable from 'components/atoms/AppTable';
import AppNotFound from 'components/molecules/AppNotFound';
import useResize from 'hook/useResize';
import useViewportHeight from 'hook/useViewportHeight';

import useFunc from './useFunc';
type PropsTypes = {
  activeKey: string;
  record: any;
};
const ContentTab2 = (props: PropsTypes) => {
  const { activeKey, record } = props;
  const isMobile = useResize(767);
  const viewPort = useViewportHeight();
  const {
    emptyParams,
    total,
    columns,
    loading,
    dataSource = [],
    currentPage,
    setCurrentPage,
    handleChangeSearchParams,
  } = useFunc(activeKey, record);
  return (
    <AppTable
      total={total}
      dataSource={dataSource}
      columns={columns}
      loading={loading}
      current={currentPage}
      setCurrent={setCurrentPage}
      pageSize={pageSize.DEFAULT}
      handleChangePage={handleChangeSearchParams}
      scroll={{
        y: !isMobile
          ? `${viewPort - 311}px`
          : Number(total) <= 20
            ? `${viewPort - 304}px`
            : `${viewPort - 489}px`,
      }}
      isFullScreen={false}
      searchWithDefaultValues={emptyParams}
      leftToolbarAppend={
        !isMobile && (
          <Fillter handleChangeSearchParams={handleChangeSearchParams} />
        )
      }
      rightToolbarAppend={
        isMobile && (
          <Fillter handleChangeSearchParams={handleChangeSearchParams} />
        )
      }
    />
  );
};

export default ContentTab2;

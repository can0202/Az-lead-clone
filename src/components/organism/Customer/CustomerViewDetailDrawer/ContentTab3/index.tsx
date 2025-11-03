import React from 'react';

import { pageSize } from 'shared/constants/AppConst';
import AppTable from 'components/atoms/AppTable';
import AppNotFound from 'components/molecules/AppNotFound';
import TaskFilterCommon from 'components/organism/Task/TaskFilterCommon';
import useResize from 'hook/useResize';
import useViewportHeight from 'hook/useViewportHeight';

import useFunc from './useFunc';
type PropsTypes = {
  record: any;
  activeKey: string;
};
const ContentTab3 = (props: PropsTypes) => {
  const { record, activeKey } = props;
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
  } = useFunc(record, activeKey);

  return (
    <AppTable
      style={{ marginTop: 0 }}
      total={total}
      dataSource={dataSource}
      columns={columns}
      loading={loading}
      current={currentPage}
      setCurrent={setCurrentPage}
      pageSize={pageSize.DEFAULT}
      handleChangePage={handleChangeSearchParams}
      scroll={{
        x: 'max-content',
        y: !isMobile
          ? `${viewPort - 311}px`
          : Number(total) <= 20
            ? `${viewPort - 304}px`
            : `${viewPort - 489}px`,
      }}
      searchWithDefaultValues={emptyParams}
      isFullScreen={false}
      leftToolbarAppend={
        !isMobile && (
          <TaskFilterCommon
            handleChangeSearchParams={handleChangeSearchParams}
          />
        )
      }
      rightToolbarAppend={
        isMobile && (
          <TaskFilterCommon
            handleChangeSearchParams={handleChangeSearchParams}
          />
        )
      }
    />
  );
};

export default ContentTab3;

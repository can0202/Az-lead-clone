import { Col, Row } from 'antd';
import React, { use } from 'react';

import { pageSize } from 'shared/constants/AppConst';
import FilterTab3 from 'components/organism/Customer/CustomerViewDetail/ContentTab4/Fillter';
import AppTable from 'components/atoms/AppTable';
import AppNotFound, { NotFoundType } from 'components/molecules/AppNotFound';
import useResize from 'hook/useResize';
import useViewportHeight from 'hook/useViewportHeight';

import useFunc from './useFunc';

type PropsTypes = {
  data: any;
  activeKey: string;
};
const ContentTab4 = (props: PropsTypes) => {
  const { data, activeKey } = props;
  const isMobile = useResize(767);
  const viewPort = useViewportHeight();
  const {
    emptyParams,
    total,
    columns,
    loading,
    dataSource,
    currentPage,
    setCurrentPage,
    handleChangeSearchParams,
  } = useFunc(data, activeKey);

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
          ? `${viewPort - 311}px`
          : Number(total) <= 20
            ? `${viewPort - 304}px`
            : `${viewPort - 489}px`,
      }}
      searchWithDefaultValues={emptyParams}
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
    />
  );
};

export default ContentTab4;

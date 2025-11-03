import React from 'react';

import { pageSize } from 'shared/constants/AppConst';
import AppDrawer from 'components/molecules/AppDrawer';
import AppTitleLable from 'components/atoms/AppTitleLable';
import AppTable from 'components/atoms/AppTable';
import CustomerViewDetailDrawer from 'components/organism/Customer/CustomerViewDetailDrawer';
import useResize from 'hook/useResize';
import useViewportHeight from 'hook/useViewportHeight';

import Filter from '../Filter';
import useFunc from './useFunc';
import AddInterestedCustomers from './AddInterestedCustomers';
type PropsTypes = {
  inventoryRecord: any;
  activeValue: string;
};
const ContentTab2 = (props: PropsTypes) => {
  const { inventoryRecord, activeValue } = props;
  const {
    total,
    columns,
    loading,
    dataSource,
    currentPage,
    setCurrentPage,
    handleChangeSearchParams,
    drawerOpen,
    setDrawerOpen,
    customer,
    setCustomer,
    handleDoubleClick,
    emptyParams,
  } = useFunc(inventoryRecord, activeValue);
  const isMobile = useResize(767);
  const viewPort = useViewportHeight();
  return (
    <>
      <AppTable
        dataSource={dataSource}
        columns={columns}
        loading={loading}
        current={currentPage}
        setCurrent={setCurrentPage}
        total={total}
        pageSize={pageSize.DEFAULT}
        handleChangePage={handleChangeSearchParams}
        searchWithDefaultValues={emptyParams}
        handleDoubleClickRow={handleDoubleClick}
        isFullScreen={false}
        leftToolbarAppend={
          !isMobile && (
            <Filter handleChangeSearchParams={handleChangeSearchParams} />
          )
        }
        rightToolbarAppend={
          <>
            {isMobile && (
              <Filter handleChangeSearchParams={handleChangeSearchParams} />
            )}
            <AddInterestedCustomers
              record={inventoryRecord}
              handleChangeSearchParams={handleChangeSearchParams}
            />
          </>
        }
        scroll={{
          x: 1000,
          y: !isMobile
            ? `${viewPort - 333}px`
            : total <= 20
              ? `${viewPort - 325}px`
              : `${viewPort - 375}px`,
        }}
      />
      <AppDrawer
        drawerOpen={drawerOpen}
        setDrawerOpen={setDrawerOpen}
        title={
          <AppTitleLable
            title={'common.viewDetailCustomer'}
            recordTitle={customer?.customer?.code}
          />
        }
        width="720"
        onCloseble={() => {
          setCustomer(null);
        }}
        styles={{
          body: {
            overflow: 'hidden',
          },
        }}
        destroyOnClose
      >
        <CustomerViewDetailDrawer record={customer} />
      </AppDrawer>
    </>
  );
};

export default ContentTab2;

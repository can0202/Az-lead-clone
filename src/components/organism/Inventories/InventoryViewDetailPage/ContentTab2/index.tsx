import { Col, Row } from 'antd';
import React from 'react';

import { pageSize } from 'shared/constants/AppConst';
import AppDrawer from 'components/molecules/AppDrawer';
import AppTitleLable from 'components/atoms/AppTitleLable';
import AppTable from 'components/atoms/AppTable';
import CustomerViewDetailDrawer from 'components/organism/Customer/CustomerViewDetailDrawer';
import AppNotFound from 'components/molecules/AppNotFound';

import Filter from '../Filter';
import useFunc from './useFunc';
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
        // locale={{
        //   emptyText: <AppNotFound searchWithDefaultValues={emptyParams} />,
        // }}
        handleDoubleClickRow={handleDoubleClick}
        leftToolbarAppend={
          <Filter handleChangeSearchParams={handleChangeSearchParams} />
        }
        scroll={{ x: 'max-content', y: 537 }}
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
        destroyOnClose
      >
        <CustomerViewDetailDrawer record={customer} />
      </AppDrawer>
    </>
  );
};

export default ContentTab2;

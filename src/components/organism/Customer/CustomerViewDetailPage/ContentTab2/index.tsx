import { Col, Row } from 'antd';
import React from 'react';
import { useSelector } from 'react-redux';
import { AppState } from '@auth0/auth0-react';

import AppTitleLable from 'components/atoms/AppTitleLable';
import AppDrawer from 'components/molecules/AppDrawer';
import AppModal from 'components/molecules/AppModal';
import { pageSize } from 'shared/constants/AppConst';
import { CustomerPermission } from 'shared/constants/AppPermission';
import AppTable from 'components/atoms/AppTable';
import InventoryDetailDrawer from 'components/organism/Inventories/InventoryDetailDrawer';

import AddRelatedInventories from './AddRelatedInventories';
import Fillter from './Fillter';
import useFunc from './useFunc';
type PropsTypes = {
  record: any;
  activeValue: string;
};
const ContentTab2 = (props: PropsTypes) => {
  const { menuPermissions } = useSelector<AppState, AppState['auth']>(
    ({ auth }) => auth,
  );
  const permission: Array<string> = menuPermissions
    ? menuPermissions['customers']
    : [];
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

    modalData,
    setOpen,
    open,
    drawerOpen,
    setDrawerOpen,
    infoInventory,
  } = useFunc(record, activeValue);

  return (
    <>
      <AppModal
        title={modalData?.title}
        description={modalData?.description}
        openModal={open}
        setOpenModal={setOpen}
        handleClose={modalData?.handleClose}
        handleSubmit={modalData?.handleSubmit}
        submitText={modalData?.submitText}
        closeText={modalData?.closeText}
        width={modalData?.width}
      />
      <AppTable
        dataSource={dataSource}
        columns={columns}
        loading={loading}
        current={currentPage}
        setCurrent={setCurrentPage}
        total={total}
        pageSize={pageSize.DEFAULT}
        handleChangePage={handleChangeSearchParams}
        leftToolbarAppend={
          <Fillter handleChangeSearchParams={handleChangeSearchParams} />
        }
        rightToolbarAppend={
          <>
            {permission?.includes(CustomerPermission.EDIT) && (
              <AddRelatedInventories
                record={record}
                handleChangeSearchParams={handleChangeSearchParams}
              />
            )}
          </>
        }
        scroll={{ x: 'max-content', y: 'calc(-438px + 100vh)' }}
      />
      <AppDrawer
        drawerOpen={drawerOpen}
        setDrawerOpen={setDrawerOpen}
        title={
          <AppTitleLable
            title={'common.inventoryInfo'}
            recordTitle={infoInventory?.code}
          />
        }
        width="720"
        destroyOnClose
      >
        <InventoryDetailDrawer recordCode={infoInventory?.code} />
      </AppDrawer>
    </>
  );
};

export default ContentTab2;

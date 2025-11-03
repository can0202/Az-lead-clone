import React from 'react';
import { useSelector } from 'react-redux';
import { AppState } from '@auth0/auth0-react';

import AppTitleLable from 'components/atoms/AppTitleLable';
import AppDrawer from 'components/molecules/AppDrawer';
import AppModal from 'components/molecules/AppModal';
import { pageSize } from 'shared/constants/AppConst';
import { CustomerPermission } from 'shared/constants/AppPermission';
import AppTable from 'components/atoms/AppTable';
import { CustomerStatus } from 'shared/constants/AppStatus';
import InventoryDetailDrawer from 'components/organism/Inventories/InventoryDetailDrawer';
import useResize from 'hook/useResize';
import useViewportHeight from 'hook/useViewportHeight';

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
  const isMobile = useResize(767);
  const viewPort = useViewportHeight();
  const permission: Array<string> = menuPermissions
    ? menuPermissions['customers']
    : [];
  const { record, activeValue } = props;
  const {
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
    handleDoubleClick,
    searchWithDefaultValues,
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
        style={{ marginTop: 0 }}
        dataSource={dataSource}
        columns={columns}
        loading={loading}
        current={currentPage}
        setCurrent={setCurrentPage}
        total={total}
        pageSize={pageSize.DEFAULT}
        handleChangePage={handleChangeSearchParams}
        handleDoubleClickRow={handleDoubleClick}
        scroll={{
          x: 1000,
          y: !isMobile
            ? `${viewPort - 333}px`
            : Number(total) <= 20
              ? `${viewPort - 326}px`
              : `${viewPort - 380}px`,
        }}
        searchWithDefaultValues={searchWithDefaultValues}
        isFullScreen={false}
        leftToolbarAppend={
          !isMobile && (
            <Fillter
              moreClasses={'app_popconfirm_custom'}
              handleChangeSearchParams={handleChangeSearchParams}
            />
          )
        }
        rightToolbarAppend={
          <>
            {isMobile && (
              <Fillter
                moreClasses={'app_popconfirm_custom'}
                handleChangeSearchParams={handleChangeSearchParams}
              />
            )}
            {permission?.includes(
              CustomerPermission?.ADD_INVENTORY_INTERESTED,
            ) &&
              record?.status?.code != CustomerStatus.STOP_TAKE_CARE &&
              record?.status?.code != CustomerStatus.COMPLETE_TAKE_CARE && (
                <AddRelatedInventories
                  record={record}
                  handleChangeSearchParams={handleChangeSearchParams}
                />
              )}
          </>
        }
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

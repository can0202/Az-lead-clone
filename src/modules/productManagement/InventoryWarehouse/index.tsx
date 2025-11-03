import { Col, Row } from 'antd';
import { useSelector } from 'react-redux';
import { AppState } from '@auth0/auth0-react';

import { pageSize } from 'shared/constants/AppConst';
import {
  InventoriesPermission,
  WarehousePermission,
} from 'shared/constants/AppPermission';
import AppTable from 'components/atoms/AppTable';
import AppResize from 'components/molecules/AppResize';
import NotPermission from 'components/organism/Common/NotPermission';
import InventoryModal from 'components/organism/Inventories/InventoryModal';
import InventoryWarehouseFilter from 'components/organism/InventoryWarehouse/Filter';
import InventoryWarehouseDetailTable from 'components/organism/Inventories/InventoriesPanel';
import InventoriesImportModal from 'components/organism/Inventories/InventoriesImportModal';
import InventoryWarehouseModal from 'components/organism/InventoryWarehouse/InventoryWarehouseModal';
import AppAddButton from 'components/atoms/AppAddButton';
import FilterSearch from 'components/organism/InventoryWarehouse/FilterSearch';
import AppHeaderBottom from 'components/molecules/AppHeaderBottom';
import AppModalV3 from 'components/molecules/AppModalV3';
import useViewportHeight from 'hook/useViewportHeight';
import useResize from 'hook/useResize';

import useInventoryWarehouse from './useInventoryWarehouse';

const InventoryWarehouse = () => {
  const { menuPermissions } = useSelector<AppState, AppState['auth']>(
    ({ auth }) => auth,
  );
  const viewPort = useViewportHeight();
  const isMobile = useResize(767);
  const permission: Array<string> = menuPermissions
    ? menuPermissions['inventory-warehouse']
    : [];
  const productPermission: Array<string> = menuPermissions
    ? menuPermissions['products']
    : [];

  const {
    total,
    columns,
    loading,
    dataSource,
    currentPage,
    setIsRefresh,
    setCurrentPage,
    currentRecord,
    isRefreshChild,
    handleCreateWarehouse,
    modalProps,
    handleChangeSearchParams,
    isOpenInventoryModal,
    isOpenImportInventoryModal,
    setIsOpenImportInventoryModal,
    setIsOpenInventoryModal,
    modalInformation,
    setModalInformation,
    isOpenInventoryWarehouseModal,
    setIsOpenInventoryWarehouseModal,
    handleClickRow,
    handleDoubleClickRow,
    emptyParams,
  } = useInventoryWarehouse(permission);

  const renderInventoryWarehouseModal = () => (
    <InventoryWarehouseModal
      info={modalInformation}
      isOpen={isOpenInventoryWarehouseModal}
      setIsOpen={setIsOpenInventoryWarehouseModal}
    />
  );

  const renderInventoryModal = () => (
    <InventoryModal
      info={modalInformation}
      isOpen={isOpenInventoryModal}
      setIsOpen={setIsOpenInventoryModal}
    />
  );

  const renderImportInventoryModal = () => (
    <InventoriesImportModal
      info={modalInformation}
      setInfo={setModalInformation}
      open={isOpenImportInventoryModal}
      setOpen={setIsOpenImportInventoryModal}
    />
  );

  const renderAppModal = () => <AppModalV3 {...modalProps} />;
  const renderAppTableContainer = () => (
    <AppTable
      style={{ marginTop: 0 }}
      bordered={false}
      total={total}
      columns={columns}
      dataSource={dataSource}
      loading={loading}
      current={currentPage}
      setCurrent={setCurrentPage}
      pageSize={pageSize.DEFAULT}
      handleChangePage={handleChangeSearchParams}
      handleClickRow={handleClickRow}
      handleDoubleClickRow={handleDoubleClickRow}
      searchWithDefaultValues={emptyParams}
      scroll={{
        x: 'max-content',
        y: 'calc(-97px + 100%)',
        // y: !isMobile
        //   ? 'calc(-97px + 100%)'
        //   : total <= 20
        //     ? `${viewPort - 216}px`
        //     : `${viewPort - 267}px`,
      }}
      isResizeTable={total > 0}
    />
  );

  const renderInventoryWarehouseDetailTable = () => (
    <InventoryWarehouseDetailTable
      isRefreshChild={isRefreshChild}
      warehouseRecord={currentRecord}
      setIsRefresh={setIsRefresh}
    />
  );

  if (!permission?.includes(WarehousePermission.ACCESS)) {
    return <NotPermission />;
  }

  return (
    <div>
      {renderInventoryWarehouseModal()}
      {renderInventoryModal()}
      {renderImportInventoryModal()}
      {renderAppModal()}
      <AppHeaderBottom
        leftChild={
          <Row gutter={[16, 16]} align={'middle'} wrap={false}>
            <Col flex={'none'}>
              <InventoryWarehouseFilter
                handleChangeSearchParams={handleChangeSearchParams}
              />
            </Col>
            <Col flex={'none'}>
              <FilterSearch
                handleChangeSearchParams={handleChangeSearchParams}
              />
            </Col>
          </Row>
        }
        rightChild={
          <>
            {permission?.includes(WarehousePermission.ADD) && (
              <AppAddButton onClick={handleCreateWarehouse} />
            )}
          </>
        }
      />
      <div
        className="content-wrapper"
        style={{ height: `${viewPort - 120}px` }}
      >
        <AppResize
          hiddenSecondChild={
            !currentRecord ||
            !productPermission?.includes(InventoriesPermission.ACCESS)
          }
          firstChild={renderAppTableContainer()}
          secondChild={renderInventoryWarehouseDetailTable()}
        />
      </div>
    </div>
  );
};
export default InventoryWarehouse;

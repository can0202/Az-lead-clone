import { Flex } from 'antd';
import { memo } from 'react';
import { useSelector } from 'react-redux';
import { AppState } from '@auth0/auth0-react';

import { pageSize } from 'shared/constants/AppConst';
import AppTitleLable from 'components/atoms/AppTitleLable';
import AppTable from 'components/atoms/AppTable';
import AppModalV3 from 'components/molecules/AppModalV3';
import { InventoriesAction } from 'shared/constants/AppActions';
import { WarehousePermission } from 'shared/constants/AppPermission';
import AppAddButton from 'components/atoms/AppAddButton';
import useResize from 'hook/useResize';

import InventoriesConfigDisplay from '../InventoriesConfigDisplay';
import InventoriesFilter from '../InventoriesFilter';
import InventoryModal from '../InventoryModal';
import useInventoriesPanel from './useInventoriesPanel';
import styles from './style.module.scss';

type InventoriesPanelProps = {
  warehouseRecord: any;
  isRefreshChild: boolean;
  setIsRefresh: (isRefresh: any) => void;
};
const InventoriesPanel = (props: InventoriesPanelProps) => {
  const { warehouseRecord, isRefreshChild, setIsRefresh } = props;
  const isMobile = useResize(767);
  const {
    total,
    inventoriesColumns,
    setInventoriesColumns,
    isLoading,
    inventoriesDataSource,
    handleChangeSearchParam,
    currentPage,
    setCurrentPage,

    modalProps,

    addInventoryInfo,
    isOpenInventoryModal,
    setIsOpenInventoryModal,

    isSearchAll,
    allColumns,
    defaultRightColumns,
    currentSelectedRows,
    setCurrentSelectedRows,
    formCode,
    dataSource,
    setDataSource,
    handleAction,
    handleDoubleClickRow,
  } = useInventoriesPanel(isRefreshChild, warehouseRecord, setIsRefresh);

  const { menuPermissions } = useSelector<AppState, AppState['auth']>(
    ({ auth }) => auth,
  );
  const permission: Array<string> = menuPermissions
    ? menuPermissions['inventory-warehouse']
    : [];

  return (
    <>
      <AppModalV3 {...modalProps} />
      <InventoryModal
        info={addInventoryInfo}
        isOpen={isOpenInventoryModal}
        setIsOpen={setIsOpenInventoryModal}
      />
      <AppTable
        style={{ marginTop: 0 }}
        showHeader={warehouseRecord ? true : false}
        loading={isLoading}
        columns={inventoriesColumns}
        dataSource={inventoriesDataSource}
        current={currentPage}
        setCurrent={setCurrentPage}
        total={total}
        pageSize={pageSize.DEFAULT}
        scroll={{ x: 'max-content', y: 'calc(100% - 104px)' }}
        handleChangePage={handleChangeSearchParam}
        searchWithDefaultValues={isSearchAll}
        isResizeTable={true}
        showTitle={warehouseRecord ? true : false}
        className={styles.table_inventories_detail}
        leftToolbarAppend={
          !isMobile ? (
            <InventoriesFilter
              warehouseRecord={warehouseRecord}
              handleChangeSearchParam={handleChangeSearchParam}
            />
          ) : (
            <AppTitleLable recordTitle={warehouseRecord?.code} />
          )
        }
        middleToolbarAppend={
          !isMobile && <AppTitleLable recordTitle={warehouseRecord?.code} />
        }
        rightToolbarAppend={
          <Flex align={'center'}>
            {isMobile && (
              <InventoriesFilter
                warehouseRecord={warehouseRecord}
                handleChangeSearchParam={handleChangeSearchParam}
              />
            )}
            <InventoriesConfigDisplay
              formCode={formCode}
              allColumns={allColumns}
              dataSource={dataSource}
              setDataSource={setDataSource}
              currentSelectedRows={currentSelectedRows}
              setInventoriesColumns={setInventoriesColumns}
              defaultRightColumns={defaultRightColumns}
              setCurrentSelectedRows={setCurrentSelectedRows}
            />
            {permission?.includes(WarehousePermission.ADD_INVENTORIES) && (
              <AppAddButton
                type="primary"
                onClick={() => handleAction(InventoriesAction.ADD)}
              />
            )}
          </Flex>
        }
        handleDoubleClickRow={handleDoubleClickRow}
      />
    </>
  );
};
export default memo(InventoriesPanel);

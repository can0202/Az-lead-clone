import { Col } from 'antd';
import { useSelector } from 'react-redux';
import { AppState } from '@auth0/auth0-react';

import { ActionType } from 'shared/constants/AppVariables';
import CustomerFilter from 'components/organism/Customer/CustomerFilter';
import CustomerDashboard from 'components/organism/Customer/CustomerDashboard';
import ChooseInventoryModal from 'components/organism/SalesProgram/ChooseInventoryModal';
import CustomerModal from 'components/organism/Customer/CustomerModal';
import CustomerConfigDisplay from 'components/organism/Customer/CustomerConfigDisplay';
import { CustomerPermission } from 'shared/constants/AppPermission';
import NotPermission from 'components/organism/Common/NotPermission';
import { pageSize } from 'shared/constants/AppConst';
import CustomerButtonView from 'components/organism/Customer/CustomerButtonView';
import Kanban from 'components/organism/Customer/Kanban';
import CustomerButtonSort from 'components/organism/Customer/CustomerButtonSort';
import AppTable from 'components/atoms/AppTable';
import AppModalV3 from 'components/molecules/AppModalV3';
import AppHeaderBottom from 'components/molecules/AppHeaderBottom';
import AppAddButton from 'components/atoms/AppAddButton';
import CustomerSelectWork from 'components/organism/Customer/CustomerSelectWork';
import useResize from 'hook/useResize';
import useViewportHeight from 'hook/useViewportHeight';

import useCustomerList from './useFunc';

const CustomerList = () => {
  const isMobile = useResize(767);
  const viewPort = useViewportHeight();
  const { menuPermissions } = useSelector<AppState, AppState['auth']>(
    ({ auth }) => auth,
  );
  const permission: Array<string> = menuPermissions
    ? menuPermissions['customers']
    : [];

  const {
    configDisplay,
    form,
    searchWithDefaultValues,
    loading,
    total,
    dataSource,
    setDataSource,
    current,
    setCurrent,
    customerModalOpen,
    setCustomerModalOpen,
    info,
    handleOpenCustomerModal,
    handleChangeSearchParams,

    modalProps,
    actionDisabled,
    handleSelectChange,
    selectedRowKeys,

    chooseInventoryInfo,
    chooseInventoryOpen,
    setChooseInventoryOpen,
    handleChangeModalProps,

    setIsRefresh,
    searchParams,

    isDashboard,
    handleChangeViewMode,

    allColumns,
    customerDataSource,
    customerColumns,
    setCustomerColumns,
    currentSelectedRows,
    setCurrentSelectedRows,
    defaultRightColumns,
    handleDoubleClickRow,
  } = useCustomerList(permission);

  const featureArr: Array<string> = isDashboard
    ? [
        CustomerPermission.IMPORT,
        CustomerPermission.EXPORT,
        CustomerPermission.MERGE,
      ]
    : [
        CustomerPermission.ATTACH_STAFF,
        CustomerPermission.IMPORT,
        CustomerPermission.EXPORT,
        CustomerPermission.MERGE,
        CustomerPermission.ATTACH_TAGS,
      ];
  const showFeature = permission?.some((i) => featureArr.includes(i));
  if (!permission?.includes(CustomerPermission.ACCESS)) {
    return <NotPermission />;
  }

  return (
    <>
      <AppModalV3 {...modalProps} />
      <ChooseInventoryModal
        info={chooseInventoryInfo}
        isOpen={chooseInventoryOpen}
        setIsOpen={setChooseInventoryOpen}
      />
      <CustomerModal
        info={info}
        isOpen={customerModalOpen}
        setIsOpen={setCustomerModalOpen}
      />

      <AppHeaderBottom
        leftChild={
          <>
            <CustomerFilter
              handleChangeSearchParams={handleChangeSearchParams}
            />
            <CustomerButtonView
              isDashboard={isDashboard}
              handleChangeViewMode={handleChangeViewMode}
            />
            <CustomerSelectWork
              handleChangeSearchParams={handleChangeSearchParams}
            />

            {showFeature && (
              <CustomerDashboard
                isDashboard={isDashboard}
                form={form}
                permission={permission}
                selectedRowKeys={selectedRowKeys}
                actionDisabled={actionDisabled}
                handleChangeModalProps={handleChangeModalProps}
                handleChangeSearchParams={handleChangeSearchParams}
                searchParams={searchParams}
              />
            )}
            <CustomerButtonSort
              handleChangeSearchParams={handleChangeSearchParams}
            />
            {!isDashboard && (
              <CustomerConfigDisplay
                configDisplay={configDisplay}
                allColumns={allColumns}
                dataSource={dataSource}
                setDataSource={setDataSource}
                currentSelectedRows={currentSelectedRows}
                setCurrentSelectedRows={setCurrentSelectedRows}
                setCustomerColumns={setCustomerColumns}
                defaultRightColumns={defaultRightColumns}
              />
            )}
          </>
        }
        rightChild={
          <>
            {permission?.includes(CustomerPermission.ADD) && (
              <Col>
                <AppAddButton
                  onClick={() => handleOpenCustomerModal(ActionType.ADD, null)}
                />
              </Col>
            )}
          </>
        }
      />
      <div
        className="content-wrapper"
        style={{ height: `${viewPort - 120}px` }}
      >
        {isDashboard ? (
          <Kanban searchParams={searchParams} />
        ) : (
          <AppTable
            total={total}
            columns={customerColumns}
            dataSource={customerDataSource}
            loading={loading}
            current={current}
            setCurrent={setCurrent}
            pageSize={pageSize.DEFAULT}
            scroll={{
              x: 1000,
              y: !isMobile
                ? 'calc(100vh - 265px)'
                : total <= 20
                  ? `${viewPort - 216}px`
                  : `${viewPort - 267}px`,
            }}
            showHeader={true}
            handleChangePage={handleChangeSearchParams}
            selectionType="checkbox"
            handleSelectChange={handleSelectChange}
            searchWithDefaultValues={searchWithDefaultValues}
            handleDoubleClickRow={handleDoubleClickRow}
            selectedRowKeys={selectedRowKeys}
          />
        )}
      </div>
    </>
  );
};
export default CustomerList;

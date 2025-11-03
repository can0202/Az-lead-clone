import EmployeesFilter from 'components/organism/Employee/EmployeesFilter';
import EmployeeUpdateModal from 'components/organism/Employee/EmployeeUpdateModal';
import UpdateStatusModal from 'components/organism/Employee/UpdateStatusModal';
import { EmployeesPermission } from 'shared/constants/AppPermission';
import NotPermission from 'components/organism/Common/NotPermission';
import { pageSize } from 'shared/constants/AppConst';
import AppTable from 'components/atoms/AppTable';
import AppModalV3 from 'components/molecules/AppModalV3';
import AppHeaderBottom from 'components/molecules/AppHeaderBottom';
import AppAddButton from 'components/atoms/AppAddButton';
import useResize from 'hook/useResize';
import useViewportHeight from 'hook/useViewportHeight';

import useFunc from './useFunc';

const Employees = () => {
  const isMobile = useResize(767);

  const {
    permission,
    isSearchAll,
    loading,
    total,
    columns,
    dataSource,
    current,
    setCurrent,
    handleAddEmployee,
    handleChangeSearchParams,
    info,

    editEmployeeModalOpen,
    setEditEmployeeModalOpen,

    updateStatusModalOpen,
    setUpdateStatusModalOpen,

    modalProps,
    secondModalProps,
    handleDoubleClick,
  } = useFunc();

  const viewPort = useViewportHeight();

  if (!permission?.includes(EmployeesPermission.ACCESS)) {
    return <NotPermission />;
  }

  return (
    <>
      <AppModalV3 {...modalProps} />
      <AppModalV3 {...secondModalProps} />
      <EmployeeUpdateModal
        info={info}
        isOpen={editEmployeeModalOpen}
        setIsOpen={setEditEmployeeModalOpen}
      />
      <UpdateStatusModal
        info={info}
        isOpen={updateStatusModalOpen}
        setIsOpen={setUpdateStatusModalOpen}
      />
      <AppHeaderBottom
        leftChild={
          <EmployeesFilter
            handleChangeSearchParams={handleChangeSearchParams}
          />
        }
        rightChild={
          <>
            {permission?.includes(EmployeesPermission.ADD) && (
              <AppAddButton onClick={handleAddEmployee} />
            )}
          </>
        }
      />

      <div
        className="table-wrapper content-wrapper"
        style={{ height: `${viewPort - 120}px` }}
      >
        <AppTable
          total={total}
          columns={columns}
          dataSource={dataSource}
          loading={loading}
          current={current}
          setCurrent={setCurrent}
          pageSize={pageSize.DEFAULT}
          scroll={{
            y: !isMobile
              ? 'calc(100vh - 265px)'
              : total <= 20
                ? `${viewPort - 216}px`
                : `${viewPort - 267}px`,
          }}
          handleChangePage={handleChangeSearchParams}
          searchWithDefaultValues={isSearchAll}
          handleDoubleClickRow={handleDoubleClick}
        />
      </div>
    </>
  );
};
export default Employees;

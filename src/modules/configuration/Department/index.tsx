import { useSelector } from 'react-redux';
import { AppState } from '@auth0/auth0-react';

import { pageSize } from 'shared/constants/AppConst';
import AppResize from 'components/molecules/AppResize';
import DepartmentModal from 'components/organism/Department/DepartmentModal';
import DepartmentDetailTable from 'components/organism/Department/DepartmentDetailTable';
import DepartmentFilter from 'components/organism/Department/DepartmentFilter';
import AddEmployeeModal from 'components/organism/Department/AddEmployeeModal';
import {
  DepartmentsPermission,
  IEmployeesPermission,
} from 'shared/constants/AppPermission';
import NotPermission from 'components/organism/Common/NotPermission';
import AppTable from 'components/atoms/AppTable';
import AppHeaderBottom from 'components/molecules/AppHeaderBottom';
import AppAddButton from 'components/atoms/AppAddButton';
import AppModalV3 from 'components/molecules/AppModalV3';
import useResize from 'hook/useResize';
import useViewportHeight from 'hook/useViewportHeight';

import useFunc from './useFunc';

const Department = () => {
  const isMobile = useResize(767);
  const viewPort = useViewportHeight();
  const { menuPermissions } = useSelector<AppState, AppState['auth']>(
    ({ auth }) => auth,
  );
  const permission: Array<DepartmentsPermission> = menuPermissions
    ? menuPermissions['departments']
    : [];
  const employeesPermission: Array<IEmployeesPermission> = menuPermissions
    ? menuPermissions['employees']
    : [];
  const {
    isSearchAll,
    searchParams,
    total,
    columns,
    loading,

    dataSource,
    currentPage,
    setIsRefresh,
    setCurrentPage,
    currentRecord,
    isRefreshChild,
    setIsRefreshChild,

    addDepartment,
    modalProps,

    handleChangeSearchParams,

    modalInfomation,
    isOpenDepartmentModal,
    setIsOpenDepartmentModal,

    addEmployeeOpen,
    setAddEmployeeOpen,

    handleClickRow,
    handleAction,
  } = useFunc(permission, employeesPermission);

  if (!permission?.includes(DepartmentsPermission.ACCESS)) {
    return <NotPermission />;
  }

  return (
    <div>
      <DepartmentModal
        info={modalInfomation}
        isOpen={isOpenDepartmentModal}
        setIsOpen={setIsOpenDepartmentModal}
      />
      <AddEmployeeModal
        info={modalInfomation}
        isOpen={addEmployeeOpen}
        setIsOpen={setAddEmployeeOpen}
      />
      <AppModalV3 {...modalProps} />
      <AppHeaderBottom
        leftChild={
          <DepartmentFilter
            searchParams={searchParams}
            onSubmitForm={handleChangeSearchParams}
          />
        }
        rightChild={
          <>
            {permission?.includes(DepartmentsPermission.ADD) && (
              <AppAddButton onClick={addDepartment} />
            )}
          </>
        }
      />
      <div
        className="content-wrapper"
        style={{ height: `${viewPort - 120}px` }}
      >
        <AppResize
          hiddenSecondChild={!currentRecord || (!total && isSearchAll)}
          firstChild={
            <AppTable
              style={{ marginTop: 0 }}
              currentRecord={currentRecord}
              columns={columns}
              dataSource={dataSource}
              loading={loading}
              current={currentPage}
              setCurrent={setCurrentPage}
              total={total}
              pageSize={pageSize.DEFAULT}
              handleChangePage={handleChangeSearchParams}
              handleClickRow={handleClickRow}
              scroll={{
                x: 1000,
                y: 'calc(-97px + 100%)',
              }}
              searchWithDefaultValues={isSearchAll}
              isResizeTable={dataSource?.length > 0}
            />
          }
          secondChild={
            <DepartmentDetailTable
              isRefreshChild={isRefreshChild}
              setIsRefreshChild={setIsRefreshChild}
              departmentRecord={currentRecord}
              setIsRefresh={setIsRefresh}
              handleAction={(param) => handleAction(param, currentRecord)}
            />
          }
        />
      </div>
    </div>
  );
};
export default Department;

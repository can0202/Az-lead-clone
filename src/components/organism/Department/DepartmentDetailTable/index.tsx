import { pageSize } from 'shared/constants/AppConst';
import AppTable from 'components/atoms/AppTable';
import AppModalV3 from 'components/molecules/AppModalV3';
import AppTitleLable from 'components/atoms/AppTitleLable';
import AppAddButton from 'components/atoms/AppAddButton';
import { DepartmentsAction } from 'shared/constants/AppActions';
import useResize from 'hook/useResize';

import useDepartmentDetailTable from './useFunc';
import DepartmentDetailFilter from '../DepartmentDetailFilter';

type DepartmentDetailTableProps = {
  isRefreshChild: boolean;
  setIsRefreshChild: (isRefreshChild: boolean) => void;
  departmentRecord: any;
  setIsRefresh: (isRefresh: any) => void;

  handleAction?: (param: any) => void;
};
const DepartmentDetailTable = (props: DepartmentDetailTableProps) => {
  const { isRefreshChild, setIsRefreshChild, departmentRecord, handleAction } =
    props;
  const isMobile = useResize(767);
  const {
    isSearchAll,
    total,
    columns,
    isLoading,
    dataSource,
    handleChangeSearchParam,
    currentPage,
    setCurrentPage,
    modalProps,
    handleDoubleClickRow,
  } = useDepartmentDetailTable(
    isRefreshChild,
    setIsRefreshChild,
    departmentRecord,
  );

  return (
    <>
      <AppModalV3 {...modalProps} />
      <AppTable
        loading={isLoading}
        columns={columns}
        dataSource={dataSource}
        current={currentPage}
        setCurrent={setCurrentPage}
        total={total}
        pageSize={pageSize.DEFAULT}
        scroll={{ y: 567 }}
        handleChangePage={handleChangeSearchParam}
        searchWithDefaultValues={isSearchAll}
        isResizeTable={true}
        handleDoubleClickRow={handleDoubleClickRow}
        showTitle={
          departmentRecord && Object?.keys(departmentRecord)?.length > 0
        }
        leftToolbarAppend={
          !isMobile &&
          departmentRecord &&
          columns?.length > 0 && (
            <DepartmentDetailFilter
              currentRecord={departmentRecord}
              handleChangeSearchParams={handleChangeSearchParam}
            />
          )
        }
        middleToolbarAppend={
          departmentRecord &&
          Object?.keys(departmentRecord)?.length > 0 && (
            <AppTitleLable recordTitle={departmentRecord?.code} />
          )
        }
        rightToolbarAppend={
          <>
            {isMobile && departmentRecord && columns?.length > 0 && (
              <DepartmentDetailFilter
                currentRecord={departmentRecord}
                handleChangeSearchParams={handleChangeSearchParam}
              />
            )}
            <AppAddButton
              type="primary"
              onClick={() => handleAction(DepartmentsAction.ADD_EMPLOYEES)}
            />
          </>
        }
      />
    </>
  );
};
export default DepartmentDetailTable;

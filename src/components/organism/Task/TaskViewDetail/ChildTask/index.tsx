import React from 'react';
import { useSelector } from 'react-redux';
import { AppState } from '@auth0/auth0-react';

import { pageSize } from 'shared/constants/AppConst';
import AppButtonIconAdd from 'components/atoms/AppButtonIconAdd';
import AppModal from 'components/molecules/AppModal';
import { TaskPermission } from 'shared/constants/AppPermission';
import AppTable from 'components/atoms/AppTable';
import AppModalV3 from 'components/molecules/AppModalV3';
import useResize from 'hook/useResize';

import TaskModal from '../../TaskModal';
import TaskFilterDetail from './TaskFilterDetail';
import useChildTask from './useChildTask';

type PropsTypes = {
  record: any;
  activeValue: string;
  fetchTaskDetails: (code: string) => Promise<void>;
  setModalInfo?: (data: any) => void;
};

const WorkChild = (props: PropsTypes) => {
  const isMobile = useResize(767);
  const { record, activeValue, fetchTaskDetails, setModalInfo } = props;
  const { menuPermissions } = useSelector<AppState, AppState['auth']>(
    ({ auth }) => auth,
  );
  const permission: Array<string> = menuPermissions
    ? menuPermissions['tasks']
    : [];
  const editable = permission?.includes(TaskPermission.EDIT);

  const {
    loading,
    total,
    columns,
    dataSource,
    currentPage,
    setCurrentPage,
    handleChangeSearchParams,

    modalProps,

    isOpenTaskModal,
    setIsOpenTaskModal,
    info,
    handleAddChildTask,
    handleDoubleClick,
    searchWithDefaultValues,
  } = useChildTask(
    permission,
    record,
    activeValue,
    fetchTaskDetails,
    setModalInfo,
  );
  return (
    <>
      <AppModalV3 {...modalProps} />
      <TaskModal
        info={info}
        isOpen={isOpenTaskModal}
        setIsOpen={setIsOpenTaskModal}
      />
      <AppTable
        total={total}
        dataSource={dataSource}
        columns={columns}
        loading={loading}
        current={currentPage}
        setCurrent={setCurrentPage}
        pageSize={pageSize.DEFAULT}
        scroll={{ x: 'max-content', y: 234 }}
        isFullScreen={false}
        handleChangePage={handleChangeSearchParams}
        handleDoubleClickRow={handleDoubleClick}
        searchWithDefaultValues={searchWithDefaultValues}
        leftToolbarAppend={
          !isMobile && (
            <TaskFilterDetail
              record={record}
              handleChangeSearchParams={handleChangeSearchParams}
            />
          )
        }
        rightToolbarAppend={
          <>
            {isMobile && (
              <TaskFilterDetail
                record={record}
                handleChangeSearchParams={handleChangeSearchParams}
              />
            )}
            {permission?.includes(TaskPermission.ADD) && (
              <AppButtonIconAdd onClick={handleAddChildTask} />
            )}
          </>
        }
      />
    </>
  );
};

export default WorkChild;

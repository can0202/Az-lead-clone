'use client';
import React, { memo } from 'react';
import { useSelector } from 'react-redux';
import { AppState } from '@auth0/auth0-react';

import { TaskPermission } from 'shared/constants/AppPermission';
import { pageSize } from 'shared/constants/AppConst';
import NotPermission from 'components/organism/Common/NotPermission';
import TaskButtonSearch from 'components/organism/Task/TaskButtonSearch';
import TaskButtonView from 'components/organism/Task/TaskButtonView';
import TaskFilterOptions from 'components/organism/Task/TaskFilterOptions';
import Kanban from 'components/organism/Task/Kanban';
import TaskButtonSearchProject from 'components/organism/Task/TaskButtonSearchProject';
import TaskButtonSort from 'components/organism/Task/TaskButtonSort';
import AppTable from 'components/atoms/AppTable';
import AppModalV3 from 'components/molecules/AppModalV3';
import TaskModal from 'components/organism/Task/TaskModal';
import TaskFilter from 'components/organism/Task/TaskFilter';
import AppHeaderBottom from 'components/molecules/AppHeaderBottom';
import AppAddButton from 'components/atoms/AppAddButton';
import useResize from 'hook/useResize';
import useViewportHeight from 'hook/useViewportHeight';

import useTask from './useTask';

const Task = () => {
  const isMobile = useResize(767);
  const viewPort = useViewportHeight();
  const { menuPermissions } = useSelector<AppState, AppState['auth']>(
    ({ auth }) => auth,
  );
  const permission: Array<string> = menuPermissions
    ? menuPermissions['tasks']
    : [];

  const {
    searchWithDefaultValues,
    total,
    loading,
    columns,
    dataSource,
    current,
    setCurrent,
    info,
    isOpen,
    setIsOpen,
    handleOpenFormModal,
    searchParams,
    handleChangeSearchParams,

    isOpenModal,
    modalInfo,

    isDashboard,

    project,
    projectCode,
    handleChangeProject,
    handleDoubleClickRow,
    handleChangeViewMode,
  } = useTask(permission);

  if (!permission?.includes(TaskPermission.ACCESS)) {
    return <NotPermission />;
  }

  return (
    <>
      <AppModalV3 open={isOpenModal} {...modalInfo} />
      <TaskModal info={info} isOpen={isOpen} setIsOpen={setIsOpen} />
      <AppHeaderBottom
        leftChild={
          <>
            <TaskFilter
              projectCode={projectCode}
              searchParams={searchParams}
              handleChangeSearchParams={handleChangeSearchParams}
            />
            <TaskButtonView
              isDashboard={isDashboard}
              handleChangeViewMode={handleChangeViewMode}
            />
            <TaskButtonSearchProject
              handleChangeProject={handleChangeProject}
            />
            <TaskButtonSearch
              handleChangeSearchParams={handleChangeSearchParams}
            />

            <TaskButtonSort
              handleChangeSearchParams={handleChangeSearchParams}
            />
            <TaskFilterOptions
              handleChangeSearchParams={handleChangeSearchParams}
            />
          </>
        }
        rightChild={
          <>
            {permission?.includes(TaskPermission.ADD) && (
              <AppAddButton onClick={handleOpenFormModal} />
            )}
          </>
        }
      />

      <div
        className="content-wrapper"
        style={{ height: `${viewPort - 120}px` }}
      >
        {isDashboard ? (
          <Kanban project={project} searchParams={searchParams} />
        ) : (
          <AppTable
            showHeader={true}
            total={total}
            columns={columns}
            loading={loading}
            dataSource={dataSource}
            current={current}
            setCurrent={setCurrent}
            pageSize={pageSize.DEFAULT}
            handleChangePage={handleChangeSearchParams}
            handleDoubleClickRow={handleDoubleClickRow}
            scroll={{
              x: 'max-content',
              y: !isMobile
                ? 'calc(100vh - 265px)'
                : total <= 20
                  ? `${viewPort - 216}px`
                  : `${viewPort - 267}px`,
            }}
            searchWithDefaultValues={searchWithDefaultValues}
          />
        )}
      </div>
    </>
  );
};
export default memo(Task);

import React from 'react';
import { useSelector } from 'react-redux';
import { AppState } from '@auth0/auth0-react';

import AppTitleLable from 'components/atoms/AppTitleLable';
import AppDrawer from 'components/molecules/AppDrawer';
import { pageSize } from 'shared/constants/AppConst';
import { TaskPermission } from 'shared/constants/AppPermission';
import AppTable from 'components/atoms/AppTable';
import TaskViewDetailDrawer from 'components/organism/Task/TaskViewDetailDrawer';
import AppNotFound from 'components/molecules/AppNotFound';
import useResize from 'hook/useResize';
import useViewportHeight from 'hook/useViewportHeight';

import TaskFilter from './TaskFilter';
import AddRelatedTask from './AddRelatedTask';
import useFunc from './useFunc';
type PropsTypes = {
  record: any;
  activeValue: string;
};
const ContentTab3 = (props: PropsTypes) => {
  const { menuPermissions } = useSelector<AppState, AppState['auth']>(
    ({ auth }) => auth,
  );
  const isMobile = useResize(767);
  const viewPort = useViewportHeight();
  const permission: Array<string> = menuPermissions
    ? menuPermissions['tasks']
    : [];
  const { record, activeValue } = props;
  const {
    task,
    total,
    columns,
    loading,
    dataSource,
    currentPage,
    setCurrentPage,
    handleChangeSearchParams,

    drawerOpen,
    setDrawerOpen,

    handleAction,
    searchWithDefaultValues,
  } = useFunc(record, activeValue);

  return (
    <>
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
        handleDoubleClickRow={handleAction}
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
            <TaskFilter handleChangeSearchParams={handleChangeSearchParams} />
          )
        }
        rightToolbarAppend={
          <>
            {isMobile && (
              <TaskFilter handleChangeSearchParams={handleChangeSearchParams} />
            )}
            {permission?.includes(TaskPermission.ADD) && (
              <AddRelatedTask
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
          <AppTitleLable title={'common.taskInfo'} recordTitle={task?.code} />
        }
        width="720"
      >
        <TaskViewDetailDrawer record={task} />
      </AppDrawer>
    </>
  );
};

export default ContentTab3;

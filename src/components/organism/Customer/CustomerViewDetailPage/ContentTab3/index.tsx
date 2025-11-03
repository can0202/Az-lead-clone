import { Col, Row } from 'antd';
import React from 'react';
import { useSelector } from 'react-redux';
import { AppState } from '@auth0/auth0-react';

import { pageSize } from 'shared/constants/AppConst';
import AppDrawer from 'components/molecules/AppDrawer';
import AppTitleLable from 'components/atoms/AppTitleLable';
import { TaskPermission } from 'shared/constants/AppPermission';
import AppTable from 'components/atoms/AppTable';
import TaskViewDetailDrawer from 'components/organism/Task/TaskViewDetailDrawer';

import useFunc from './useFunc';
import AddRelatedTask from './AddRelatedTask';
import TaskFilter from './TaskFilter';

type PropsTypes = {
  record: any;
  activeValue: string;
};
const ContentTab3 = (props: PropsTypes) => {
  const { menuPermissions } = useSelector<AppState, AppState['auth']>(
    ({ auth }) => auth,
  );
  const permission: Array<string> = menuPermissions
    ? menuPermissions['tasks']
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

    drawerOpen,
    setDrawerOpen,
    workRelated,
    handleDoubleClickRow,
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
        handleDoubleClickRow={handleDoubleClickRow}
        scroll={{ x: 'max-content', y: 'calc(-438px + 100vh)' }}
        leftToolbarAppend={
          <TaskFilter handleChangeSearchParams={handleChangeSearchParams} />
        }
        rightToolbarAppend={
          permission?.includes(TaskPermission.ADD) && (
            <AddRelatedTask
              record={record}
              handleChangeSearchParams={handleChangeSearchParams}
            />
          )
        }
      />
      <AppDrawer
        drawerOpen={drawerOpen}
        setDrawerOpen={setDrawerOpen}
        title={
          <AppTitleLable
            title={'common.taskInfo'}
            recordTitle={workRelated?.code}
          />
        }
        width="720"
      >
        <TaskViewDetailDrawer record={workRelated} />
      </AppDrawer>
    </>
  );
};

export default ContentTab3;

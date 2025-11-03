import { Col, Row } from 'antd';
import React from 'react';

import { pageSize } from 'shared/constants/AppConst';
import AppDrawer from 'components/molecules/AppDrawer';
import AppTitleLable from 'components/atoms/AppTitleLable';
import AppTable from 'components/atoms/AppTable';
import TaskFilterCommon from 'components/organism/Task/TaskFilterCommon';
import AppNotFound, { NotFoundType } from 'components/molecules/AppNotFound';
import { TaskPermission } from 'shared/constants/AppPermission';
import TaskViewDetailDrawer from 'components/organism/Task/TaskViewDetailDrawer';
import useResize from 'hook/useResize';
import useViewportHeight from 'hook/useViewportHeight';

import styles from '../style.module.scss';
import AddRelatedTask from './AddRelatedTask';
import useFunc from './useFunc';
type PropsTypes = {
  record: any;
  activeValue: string;
};
const ContentTab3 = (props: PropsTypes) => {
  const { record, activeValue } = props;
  const {
    taskPermission,
    emptyParams,
    total,
    columns,
    loading,
    dataSource,
    currentPage,
    setCurrentPage,
    handleChangeSearchParams,

    drawerOpen,
    setDrawerOpen,
    taskRecord,
    handleDoubleClick,
    searchWithDefaultValues,
  } = useFunc(record, activeValue);
  const isMobile = useResize(767);
  const viewPort = useViewportHeight();
  return (
    <>
      <AppTable
        total={total}
        dataSource={dataSource}
        columns={columns}
        loading={loading}
        current={currentPage}
        setCurrent={setCurrentPage}
        pageSize={pageSize.DEFAULT}
        handleChangePage={handleChangeSearchParams}
        scroll={{
          x: 1000,
          y: !isMobile
            ? `${viewPort - 333}px`
            : total <= 20
              ? `${viewPort - 325}px`
              : `${viewPort - 375}px`,
        }}
        searchWithDefaultValues={searchWithDefaultValues}
        handleDoubleClickRow={handleDoubleClick}
        isFullScreen={false}
        leftToolbarAppend={
          !isMobile && (
            <TaskFilterCommon
              handleChangeSearchParams={handleChangeSearchParams}
            />
          )
        }
        rightToolbarAppend={
          <>
            {isMobile && (
              <TaskFilterCommon
                handleChangeSearchParams={handleChangeSearchParams}
              />
            )}

            {taskPermission?.includes(TaskPermission.ADD) && (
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
          <AppTitleLable
            title={'common.taskInfo'}
            recordTitle={taskRecord?.code}
          />
        }
        width="720"
        className={styles.drawer_cart}
      >
        <TaskViewDetailDrawer record={taskRecord} />
      </AppDrawer>
    </>
  );
};

export default ContentTab3;

import { useIntl } from 'react-intl';
import { useSelector } from 'react-redux';
import { AppState } from '@auth0/auth0-react';

import WorkFlowModal from 'components/organism/WorkFlow/WorkFlowModal';
import WorkFlowFilter from 'components/organism/WorkFlow/WorkFlowFilter';
import { pageSize } from 'shared/constants/AppConst';
import { WorkFlowsPermission } from 'shared/constants/AppPermission';
import NotPermission from 'components/organism/Common/NotPermission';
import AppTable from 'components/atoms/AppTable';
import AppModalV3 from 'components/molecules/AppModalV3';
import AppHeaderBottom from 'components/molecules/AppHeaderBottom';
import AppAddButton from 'components/atoms/AppAddButton';
import useResize from 'hook/useResize';
import useViewportHeight from 'hook/useViewportHeight';

import useWorkFlow from './useWorkFlow';

const WorkFlow = () => {
  const isMobile = useResize(767);
  const viewPort = useViewportHeight();
  const { menuPermissions } = useSelector<AppState, AppState['auth']>(
    ({ auth }) => auth,
  );
  const permission: Array<string> = menuPermissions
    ? menuPermissions['work-flows']
    : [];
  const { messages } = useIntl();
  const {
    isSearchAll,
    loading,
    total,
    columns,
    dataSource,
    current,
    setCurrent,
    workFlowModalOpen,
    setWorkFlowModalOpen,
    info,
    handleOpenWorkflowModal,
    handleChangeSearchParams,
    modalProps,
    handleDoubleClickRow,
  } = useWorkFlow(permission);

  if (!permission?.includes(WorkFlowsPermission.ACCESS)) {
    return <NotPermission />;
  }

  return (
    <>
      <AppModalV3 {...modalProps} />
      <WorkFlowModal
        info={info}
        isOpen={workFlowModalOpen}
        setIsOpen={setWorkFlowModalOpen}
      />
      <AppHeaderBottom
        leftChild={
          <WorkFlowFilter handleChangeSearchParams={handleChangeSearchParams} />
        }
        rightChild={
          <>
            {permission?.includes(WorkFlowsPermission.ADD) && (
              <AppAddButton onClick={handleOpenWorkflowModal} />
            )}
          </>
        }
      />
      <div
        className="content-wrapper"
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
          handleChangePage={handleChangeSearchParams}
          scroll={{
            x: 'max-content',
            y: !isMobile
              ? 'calc(100vh - 265px)'
              : total <= 20
                ? `${viewPort - 216}px`
                : `${viewPort - 267}px`,
          }}
          handleDoubleClickRow={handleDoubleClickRow}
          searchWithDefaultValues={isSearchAll}
        />
      </div>
    </>
  );
};
export default WorkFlow;

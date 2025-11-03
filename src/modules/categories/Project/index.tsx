import { useSelector } from 'react-redux';
import { AppState } from '@auth0/auth0-react';

import ProjectFilter from 'components/organism/Project/ProjectFilter';
import ProjectModal from 'components/organism/Project/ProjectModal';
import { ProjectPermission } from 'shared/constants/AppPermission';
import NotPermission from 'components/organism/Common/NotPermission';
import { pageSize } from 'shared/constants/AppConst';
import AppTable from 'components/atoms/AppTable';
import AppHeaderBottom from 'components/molecules/AppHeaderBottom';
import AppAddButton from 'components/atoms/AppAddButton';
import AppModalV3 from 'components/molecules/AppModalV3';
import useResize from 'hook/useResize';
import useViewportHeight from 'hook/useViewportHeight';

import useProject from './useFunc';

const Project = () => {
  const isMobile = useResize(767);
  const viewPort = useViewportHeight();
  const { menuPermissions } = useSelector<AppState, AppState['auth']>(
    ({ auth }) => auth,
  );
  const permission: Array<string> = menuPermissions
    ? menuPermissions['projects']
    : [];

  const {
    isSearchAll,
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
    handleChangeSearchParams,

    modalProps,
    handleDoubleClick,
  } = useProject(permission);

  if (!permission?.includes(ProjectPermission.ACCESS)) {
    return <NotPermission />;
  }

  return (
    <>
      <AppModalV3 {...modalProps} />
      <ProjectModal info={info} isOpen={isOpen} setIsOpen={setIsOpen} />
      <AppHeaderBottom
        leftChild={
          <ProjectFilter handleChangeSearchParams={handleChangeSearchParams} />
        }
        rightChild={
          <>
            {permission?.includes(ProjectPermission.ADD) && (
              <AppAddButton onClick={handleOpenFormModal} />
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
          loading={loading}
          dataSource={dataSource}
          current={current}
          setCurrent={setCurrent}
          pageSize={pageSize.DEFAULT}
          scroll={{
            x: 'max-content',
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
export default Project;

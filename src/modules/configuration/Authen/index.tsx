import { Col, Row } from 'antd';
import { useSelector } from 'react-redux';
import { AppState } from '@auth0/auth0-react';
import { useIntl } from 'react-intl';

import AppButton from 'components/atoms/AppButton';
import { RolesPermission } from 'shared/constants/AppPermission';
import { pageSize } from 'shared/constants/AppConst';
import AuthenFilter from 'components/organism/Authen/AuthenFilter';
import { ActionType } from 'shared/constants/AppVariables';
import AuthenModal from 'components/organism/Authen/AuthenModal';
import PermissionModal from 'components/organism/Authen/PermissionModal';
import AppNotFound, { NotFoundType } from 'components/molecules/AppNotFound';
import NotPermission from 'components/organism/Common/NotPermission';
import AppTable from 'components/atoms/AppTable';
import AppModalV3 from 'components/molecules/AppModalV3';
import AppHeaderBottom from 'components/molecules/AppHeaderBottom';
import AppAddButton from 'components/atoms/AppAddButton';
import useResize from 'hook/useResize';
import useViewportHeight from 'hook/useViewportHeight';

import useAuthen from './useFunc';

const Authen = () => {
  const isMobile = useResize(767);
  const viewPort = useViewportHeight();
  const { menuPermissions } = useSelector<AppState, AppState['auth']>(
    ({ auth }) => auth,
  );
  const permission: Array<string> = menuPermissions
    ? menuPermissions['authen']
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
    authenModalOpen,
    setAuthenModalOpen,
    authenModalPermissionOpen,
    setAuthenModalPermissionOpen,
    info,
    handleOpenAuthenModal,
    handleChangeSearchParams,
    modalProps,
    handleDoubleClickRow,
  } = useAuthen(permission);

  if (!permission?.includes(RolesPermission.ACCESS)) {
    return <NotPermission />;
  }

  return (
    <>
      <AppModalV3 {...modalProps} />
      <PermissionModal
        record={info?.record}
        isOpen={authenModalPermissionOpen}
        setIsOpen={setAuthenModalPermissionOpen}
      />
      <AuthenModal
        info={info}
        isOpen={authenModalOpen}
        setIsOpen={setAuthenModalOpen}
      />
      <AppHeaderBottom
        leftChild={
          <AuthenFilter handleChangeSearchParams={handleChangeSearchParams} />
        }
        rightChild={
          <>
            {permission?.includes(RolesPermission.ADD) && (
              <AppAddButton
                onClick={() => handleOpenAuthenModal(ActionType.ADD, null)}
              />
            )}
          </>
        }
      />
      <div
        className="content-wrapper"
        style={{ height: `${viewPort - 120}px` }}
      >
        <AppTable
          tableLayout="fixed"
          total={total}
          columns={columns}
          dataSource={dataSource}
          loading={loading}
          current={current}
          setCurrent={setCurrent}
          pageSize={pageSize.DEFAULT}
          scroll={{
            x: 1000,
            y: !isMobile
              ? 'calc(100vh - 265px)'
              : total <= 20
                ? `${viewPort - 216}px`
                : `${viewPort - 267}px`,
          }}
          handleChangePage={handleChangeSearchParams}
          searchWithDefaultValues={isSearchAll}
          handleDoubleClickRow={handleDoubleClickRow}
        />
      </div>
    </>
  );
};
export default Authen;

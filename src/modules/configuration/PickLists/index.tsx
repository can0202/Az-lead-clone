import { Col, Row } from 'antd';
import { useSelector } from 'react-redux';
import { AppState } from '@auth0/auth0-react';
import { useIntl } from 'react-intl';

import { pageSize } from 'shared/constants/AppConst';
import { PickListPermission } from 'shared/constants/AppPermission';
import AppButton from 'components/atoms/AppButton';
import PickListModal from 'components/organism/PickLists/PickListModal';
import PickListsFilter from 'components/organism/PickLists/PickListsFilter';
import AppNotFound, { NotFoundType } from 'components/molecules/AppNotFound';
import NotPermission from 'components/organism/Common/NotPermission';
import AppTable from 'components/atoms/AppTable';
import AppModalV3 from 'components/molecules/AppModalV3';
import AppHeaderBottom from 'components/molecules/AppHeaderBottom';
import AppAddButton from 'components/atoms/AppAddButton';
import useResize from 'hook/useResize';
import useViewportHeight from 'hook/useViewportHeight';

import usePickLists from './usePickLists';

const PickLists = () => {
  const { menuPermissions } = useSelector<AppState, AppState['auth']>(
    ({ auth }) => auth,
  );
  const isMobile = useResize(767);
  const viewPort = useViewportHeight();
  const permission: Array<string> = menuPermissions
    ? menuPermissions['pick-lists']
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
    pickListModalOpen,
    setPickListModalOpen,

    pickListModalInfo,
    handleOpenPickListModal,
    handleChangeSearchParams,
    modalProps,
    handleDoubleClickRow,
  } = usePickLists(permission);

  if (!permission?.includes(PickListPermission.ACCESS)) {
    return <NotPermission />;
  }

  return (
    <>
      <AppModalV3 {...modalProps} />
      <PickListModal
        info={pickListModalInfo}
        isOpen={pickListModalOpen}
        setIsOpen={setPickListModalOpen}
      />
      <AppHeaderBottom
        leftChild={
          <PickListsFilter
            handleChangeSearchParams={handleChangeSearchParams}
          />
        }
        rightChild={
          <>
            {permission?.includes(PickListPermission.ADD) && (
              <AppAddButton onClick={handleOpenPickListModal} />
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
          searchWithDefaultValues={isSearchAll}
          handleDoubleClickRow={handleDoubleClickRow}
          scroll={{
            x: 'max-content',
            y: !isMobile
              ? 'calc(100vh - 265px)'
              : total <= 20
                ? `${viewPort - 216}px`
                : `${viewPort - 267}px`,
          }}
        />
      </div>
    </>
  );
};
export default PickLists;

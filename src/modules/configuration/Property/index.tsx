import { useSelector } from 'react-redux';
import { AppState } from '@auth0/auth0-react';

import PropertyModal from 'components/organism/Property/PropertyModal';
import PropertyFilter from 'components/organism/Property/PropertyFilter';
import AppNotFound, { NotFoundType } from 'components/molecules/AppNotFound';
import { PropertiesPermission } from 'shared/constants/AppPermission';
import { pageSize } from 'shared/constants/AppConst';
import NotPermission from 'components/organism/Common/NotPermission';
import AppTable from 'components/atoms/AppTable';
import AppModalV3 from 'components/molecules/AppModalV3';
import AppHeaderBottom from 'components/molecules/AppHeaderBottom';
import AppAddButton from 'components/atoms/AppAddButton';
import useResize from 'hook/useResize';
import useViewportHeight from 'hook/useViewportHeight';

import useProperty from './useProperty';

const Property = () => {
  const { menuPermissions } = useSelector<AppState, AppState['auth']>(
    ({ auth }) => auth,
  );
  const isMobile = useResize(767);
  const viewPort = useViewportHeight();
  const permission = menuPermissions ? menuPermissions['properties'] : [];
  const {
    isSearchAll,
    loading,
    total,
    columns,
    dataSource,
    current,
    setCurrent,
    propertyModalOpen,
    setPropertyModalOpen,
    info,
    handleOpenPropertyModal,
    handleChangeSearchParams,
    modalProps,
    handleDoubleClickRow,
  } = useProperty(permission);

  if (!permission?.includes(PropertiesPermission.ACCESS)) {
    return <NotPermission />;
  }

  return (
    <>
      <AppModalV3 {...modalProps} />
      <PropertyModal
        info={info}
        isOpen={propertyModalOpen}
        setIsOpen={setPropertyModalOpen}
      />
      <AppHeaderBottom
        leftChild={
          <PropertyFilter handleChangeSearchParams={handleChangeSearchParams} />
        }
        rightChild={
          <>
            {permission?.includes(PropertiesPermission.ADD) && (
              <AppAddButton onClick={handleOpenPropertyModal} />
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
            x: 'max-content',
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
export default Property;

import { useSelector } from 'react-redux';
import { AppState } from '@auth0/auth0-react';

import JopTypesFilter from 'components/organism/JobTypes/JobTypesFilter';
import { pageSize } from 'shared/constants/AppConst';
import { JobTypesPermission } from 'shared/constants/AppPermission';
import NotPermission from 'components/organism/Common/NotPermission';
import AppTable from 'components/atoms/AppTable';
import AppModalV3 from 'components/molecules/AppModalV3';
import AppHeaderBottom from 'components/molecules/AppHeaderBottom';
import AppAddButton from 'components/atoms/AppAddButton';
import useResize from 'hook/useResize';
import useViewportHeight from 'hook/useViewportHeight';

import useJobTypes from './useJobTypes';

const JobTypes = () => {
  const { menuPermissions } = useSelector<AppState, AppState['auth']>(
    ({ auth }) => auth,
  );
  const isMobile = useResize(767);
  const viewPort = useViewportHeight();
  const permission: Array<string> = menuPermissions
    ? menuPermissions['job-types']
    : [];

  const {
    searchWithDefaultValues,
    modalProps,
    total,
    loading,
    columns,
    dataSource,
    current,
    setCurrent,
    handleAddJobType,
    handleChangeSearchParams,
    handleDoubleClickRow,
  } = useJobTypes(permission);

  if (!permission?.includes(JobTypesPermission.ACCESS)) {
    return <NotPermission />;
  }

  return (
    <>
      <AppModalV3 {...modalProps} />
      <AppHeaderBottom
        leftChild={
          <JopTypesFilter handleChangeSearchParams={handleChangeSearchParams} />
        }
        rightChild={
          <>
            {permission?.includes(JobTypesPermission.ADD) && (
              <AppAddButton onClick={handleAddJobType} />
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
          searchWithDefaultValues={searchWithDefaultValues}
          handleDoubleClickRow={handleDoubleClickRow}
        />
      </div>
    </>
  );
};
export default JobTypes;

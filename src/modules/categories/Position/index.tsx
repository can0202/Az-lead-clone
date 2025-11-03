import { pageSize } from 'shared/constants/AppConst';
import AppTable from 'components/atoms/AppTable';
import AppModalV3 from 'components/molecules/AppModalV3';
import AppHeaderBottom from 'components/molecules/AppHeaderBottom';
import AppAddButton from 'components/atoms/AppAddButton';
import PositionFilter from 'components/organism/Position/PositionFilter';
import useResize from 'hook/useResize';
import useViewportHeight from 'hook/useViewportHeight';

import usePosition from './usePosition';

const Position = () => {
  const isMobile = useResize(767);
  const viewPort = useViewportHeight();
  const {
    isSearchAll,
    total,
    loading,
    columns,
    dataSource,
    current,
    setCurrent,
    handleAddPosition,
    handleChangeSearchParams,

    modalProps,
    handleDoubleClickRow,
  } = usePosition();

  return (
    <>
      <AppModalV3 {...modalProps} />
      <AppHeaderBottom
        leftChild={
          <PositionFilter handleChangeSearchParams={handleChangeSearchParams} />
        }
        rightChild={
          <>
            <AppAddButton onClick={handleAddPosition} />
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
export default Position;

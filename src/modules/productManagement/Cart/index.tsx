import CartSearchFor from 'components/organism/Cart/CartSearchFor';
import CartFilter from 'components/organism/Cart/CartFilter';
import CardSales from 'components/organism/Cart/CardSales';
import AppHeaderBottom from 'components/molecules/AppHeaderBottom';
import useViewportHeight from 'hook/useViewportHeight';

import useCart from './useCart';

const Cart = () => {
  const {
    total,
    loading,
    currentPage,
    setCurrentPage,
    searchParams,
    dataSource,
    handleChangeSearchParams,
    searchWithDefaultValues,
  } = useCart();
  const viewPort = useViewportHeight();
  return (
    <>
      <AppHeaderBottom
        leftChild={
          <>
            <CartFilter handleChangeSearchParams={handleChangeSearchParams} />
            <CartSearchFor
              handleChangeSearchParams={handleChangeSearchParams}
            />
          </>
        }
      />
      <div
        className="content-wrapper"
        style={{ height: `${viewPort - 120}px` }}
      >
        <CardSales
          total={total}
          loading={loading}
          dataSource={dataSource}
          currentPage={currentPage}
          setCurrentPage={setCurrentPage}
          searchParams={searchParams}
          handleChangeSearchParams={handleChangeSearchParams}
          searchWithDefaultValues={searchWithDefaultValues}
        />
      </div>
    </>
  );
};
export default Cart;

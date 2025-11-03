import AppHeaderBottom from 'components/molecules/AppHeaderBottom';
import ProductFilter from 'components/organism/Products/ProductFilter';
import ProductSearchFor from 'components/organism/Products/ProductSearchFor';
import ProductTable from 'components/organism/Products/ProductTable';
import AppAddButton from 'components/atoms/AppAddButton';
import ProductAddAndUpdate from 'components/organism/Products/ProductAddAndUpdate';
import useViewportHeight from 'hook/useViewportHeight';

import useProductList from './useProductList';

const ProductList = () => {
  const {
    info,
    total,
    loading,
    currentPage,
    setCurrentPage,
    searchParams,
    dataSource,
    handleChangeSearchParams,
    addProductOpen,
    setAddProductOpen,
    handleAddProduct,
    searchWithDefaultValues,
  } = useProductList();
  const viewPort = useViewportHeight();
  return (
    <>
      <AppHeaderBottom
        leftChild={
          <>
            <ProductFilter
              handleChangeSearchParams={handleChangeSearchParams}
            />
            <ProductSearchFor
              handleChangeSearchParams={handleChangeSearchParams}
            />
          </>
        }
        rightChild={<AppAddButton onClick={handleAddProduct} />}
      />
      <ProductAddAndUpdate
        info={info}
        open={addProductOpen}
        setOpen={setAddProductOpen}
      />
      <div
        className="content-wrapper"
        style={{ height: `${viewPort - 120}px` }}
      >
        <ProductTable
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

export default ProductList;

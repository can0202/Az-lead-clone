import { useDispatch } from 'react-redux';
import { useState, useEffect } from 'react';

import { pageSize } from 'shared/constants/AppConst';
import { addLeadingZeros } from 'utils/FormUtils';
import { onGetProducts } from 'redux/actions/Products';
import { ActionType } from 'shared/constants/AppVariables';
import { IsSearchFor } from 'types/models/Inventory';
import { ProductFilterProps } from 'types/payload/Product.payload';
import ObjectHelper from 'utils/ObjectHelper';

const useProductList = () => {
  const dispatch = useDispatch();
  const [loading, setLoading] = useState(false);
  const [total, setTotal] = useState(0);
  const [currentPage, setCurrentPage] = useState(1);
  const [dataSource, setDataSource] = useState<Array<any> | undefined>([]);
  const [searchParams, setSearchParams] = useState<ProductFilterProps>({
    page: 1,
    pageSize: pageSize.LOAD_MORE,
    searchText: '',
    formCodes: '',
    isAlphabet: false,
    isSearchCart: false,
    isSearchFor: IsSearchFor.ME,
  });
  const [searchWithDefaultValues, setSearchWithDefaultValues] = useState(true);

  const [info, setInfo] = useState({
    type: ActionType.ADD,
    record: null,
    action: () => {},
  });
  const [addProductOpen, setAddProductOpen] = useState(false);

  const fetchProducts = async () => {
    setLoading(true);
    const searchWithDefaultValues = ObjectHelper.isEmpty(searchParams, [
      'page',
      'pageSize',
      'isSearchFor',
      'isAlphabet',
      'isSearchCart',
    ]);
    setSearchWithDefaultValues(searchWithDefaultValues);
    const res: any = await dispatch(onGetProducts(searchParams));
    const total = res?.total || 0;
    const dataSource = [];
    const elements = res?.elements || [];
    const current = res?.currentPage || 1;
    elements.forEach((item: any, index: number) => {
      const page = (current - 1) * pageSize.DEFAULT + index + 1;
      dataSource.push({
        ...item,
        index: addLeadingZeros(
          page,
          page.toString().length + (1 - page.toString().length),
        ),
        key: item?.code ? item?.code : index,
      });
    });
    setTotal(total);
    setDataSource(dataSource);
    setCurrentPage(current);
    setLoading(false);
  };

  useEffect(() => {
    fetchProducts();
  }, [searchParams]);

  const handleChangeSearchParams = (values: any) => {
    setSearchParams({
      ...searchParams,
      ...values,
    });
  };

  const handleAddProduct = () => {
    setInfo({
      type: ActionType.ADD,
      record: null,
      action: () => {
        setAddProductOpen(false);
        handleChangeSearchParams({ ...searchParams, page: 1 });
      },
    });
    setAddProductOpen(true);
  };

  return {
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
  };
};

export default useProductList;

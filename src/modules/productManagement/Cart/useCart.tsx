import { useDispatch } from 'react-redux';
import { useState, useEffect } from 'react';

import { pageSize } from 'shared/constants/AppConst';
import { onGetCarts } from 'redux/actions/Cart';
import { addLeadingZeros } from 'utils/FormUtils';
import ObjectHelper from 'utils/ObjectHelper';
import { CartFilterProps } from 'types/payload/Cart.payload';
import { IsSearchFor } from 'types/models/Inventory';

const useCart = () => {
  const dispatch = useDispatch();
  const [loading, setLoading] = useState(false);
  const [total, setTotal] = useState(0);
  const [currentPage, setCurrentPage] = useState(1);
  const [dataSource, setDataSource] = useState<Array<any> | undefined>([]);
  const [searchWithDefaultValues, setSearchWithDefaultValues] = useState(true);
  const [searchParams, setSearchParams] = useState<CartFilterProps>({
    page: 1,
    pageSize: pageSize.LOAD_MORE,
    searchText: '',
    formCodes: '',
    isAlphabet: false,
    isSearchCart: true,
    isSearchFor: IsSearchFor.ME,
    dynamicQuery: {},
  });

  const fetchCarts = async () => {
    setLoading(true);
    const res: any = await dispatch(onGetCarts(searchParams));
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
    fetchCarts();
  }, [searchParams]);

  const handleChangeSearchParams = (values: any) => {
    const searchWithDefaultValues = ObjectHelper.isEmpty(searchParams, [
      'page',
      'pageSize',
    ]);
    setSearchWithDefaultValues(searchWithDefaultValues);
    setSearchParams({
      ...searchParams,
      ...values,
    });
  };

  return {
    total,
    loading,
    currentPage,
    setCurrentPage,
    searchParams,
    dataSource,
    handleChangeSearchParams,
    searchWithDefaultValues,
  };
};

export default useCart;

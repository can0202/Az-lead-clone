'use client';
import { SelectProps } from 'antd';
import { memo, useCallback, useEffect, useState } from 'react';
import { useDispatch } from 'react-redux';
import { debounce } from 'lodash';

import ArrayHelper from 'utils/ArrayHelper';
import AppLoader from '@crema/components/AppLoader';

import AppSelect from '../AppSelect';
import NotFoundSelect from '../NotFoundSelect';
type SelectLoadMoreProps = {
  useForInventories?: boolean;
  searchParams?: any;
  onGetOptions?: (params: any) => void;
  hasOtherOptions?: boolean;
  maxTagTextLength?: number;
  searchWithDefaultValues?: boolean;
};
const AppSelectLoadMore: React.FC<SelectProps & SelectLoadMoreProps> = (
  props: SelectProps & SelectLoadMoreProps,
) => {
  const dispatch = useDispatch();
  const {
    useForInventories = false,
    searchParams,
    onGetOptions,
    onChange,
    defaultValue = [],
    hasOtherOptions = false,
    maxTagTextLength,
  } = props;
  const [loading, setLoading] = useState(false);
  const [loadmore, setLoadmore] = useState(false);
  const [isSearch, setIsSearch] = useState(false);
  const [options, setOptions] = useState<{ label: string; value: string }[]>(
    [],
  );

  const [search, setSearch] = useState<any>();
  useEffect(() => {
    setSearch(searchParams);
  }, [searchParams]);
  const [currentPage, setCurrentPage] = useState(1);
  const fetchOptions = useCallback(async () => {
    if (!search) return;
    setLoading(true);
    const res: any = await dispatch(
      onGetOptions({
        ...search,
        page: loadmore ? search.page + 1 : search.page,
      }),
    );
    const optionsAPI: { label: string; value: string; emoji?: string }[] = [];
    res?.elements?.map((item: any) => {
      const label = useForInventories
        ? `${item.productCode} - ${item?.name || item.productCode}`
        : item?.name;
      optionsAPI.push({
        ...item,
        label: label,
        value: item.code,
        emoji: item.thumbnail ?? item.avatar,
      });
    });
    let allOptions: { label: string; value: string }[] = ([] = loadmore
      ? [...options, ...optionsAPI]
      : [...optionsAPI]);
    if (!search.searchText) {
      allOptions = [...defaultValue, ...allOptions];
    }
    if (loadmore && optionsAPI.length > 0) setCurrentPage(search?.page + 1);
    else setCurrentPage(search?.page);
    const newOption = ArrayHelper.GetOptionsUniqueByKey(allOptions, 'value');
    setOptions(newOption);
    setLoading(false);
    setIsSearch(false);
    setTimeout(() => {
      setLoadmore(false);
    }, 200);
  }, [search, loadmore]);

  useEffect(() => {
    fetchOptions();
  }, [search]);

  const handlePopupScroll = async (event: any) => {
    const target = event.target;
    if (target.scrollTop + target.offsetHeight === target.scrollHeight) {
      await setLoadmore(true);
      setSearch((pre) => ({
        ...pre,
        page: currentPage,
      }));
      target.scrollTo(0, target.scrollHeight);
    }
  };

  const handleSearch = useCallback(
    debounce((e) => {
      setIsSearch(true);
      setOptions([]);
      setSearch((pre) => ({
        ...pre,
        page: 1,
        searchText: e,
      }));
    }, 350),
    [],
  );

  const handleChange = (e: any, option?: any) => {
    onChange?.(e, option);
  };

  let allOptions: Array<any> = [];

  const searchText = search?.searchText;
  const page = search?.page || 1;
  const initOptions: { label: string; value: string }[] =
    !searchText && page == 1 && !isSearch ? [...defaultValue] : [];
  allOptions = [...initOptions, ...options, ...allOptions];
  if (hasOtherOptions)
    allOptions = [{ label: 'Chưa cập nhật', value: '-1' }, ...allOptions];
  allOptions = ArrayHelper.GetOptionsUniqueByKey(allOptions, 'value');

  return (
    <AppSelect
      filterOption={false}
      loading={loading || loadmore || isSearch}
      allowClear={!loading && !loadmore}
      options={allOptions}
      onSearch={(e) => {
        handleSearch(e);
      }}
      onChange={(e, option) => {
        handleChange(e, option);
      }}
      onPopupScroll={handlePopupScroll}
      maxTagTextLength={maxTagTextLength}
      maxTagCount={'responsive'}
      notFoundContent={
        loading || isSearch ? <AppLoader size="small" /> : <NotFoundSelect />
      }
      {...props}
      onDropdownVisibleChange={(e) => {
        if (e && search?.searchText) {
          setOptions([]);
          setLoading(true);
          handleSearch('');
        }
      }}
      defaultValue={defaultValue}
    />
  );
};

export default memo(AppSelectLoadMore);

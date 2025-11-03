import { AppState } from '@auth0/auth0-react';
import { useEffect, useState } from 'react';
import { useSelector } from 'react-redux';

const useTaskButtonSort = (handleChangeSearchParams: (values: any) => void) => {
  const { categories } = useSelector<AppState, AppState['category']>(
    ({ category }) => category,
  );
  const [sortOptions, setSortOptions] = useState([]);
  const [value, setValue] = useState('');
  useEffect(() => {
    if (categories) {
      const optionSort: Array<any> = [];
      const options: Array<any> = categories?.filterSortTaskTypeShopCat || [];
      options?.map((item: any) => {
        optionSort.push({
          label: item?.name,
          value: item?.code,
          metadata: item?.metadata,
        });
      });
      setValue(optionSort[0]);
      setSortOptions(optionSort);
    }
  }, [categories]);

  const handleChangeSort = async (e: any) => {
    const searchParams = {
      page: 1,
      sortType: e,
    };
    setValue(e);
    setTimeout(() => {
      handleChangeSearchParams(searchParams);
    }, 200);
  };
  return { sortOptions, value, handleChangeSort };
};

export default useTaskButtonSort;

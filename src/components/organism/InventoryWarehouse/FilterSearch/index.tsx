import React, { memo, useState } from 'react';

import AppSelect from 'components/atoms/AppSelect';
import BoxMinimalistic from 'assets/icon/BoxMinimalistic.svg';
import IconChecked from 'assets/customer/icon/Check.svg';

import styles from './style.module.scss';

type FilterSearchProps = {
  handleChangeSearchParams: (params: any) => void;
};

const FilterSearch = (props: FilterSearchProps) => {
  const { handleChangeSearchParams } = props;
  const [isSearchForMe, setIsSearchForMe] = useState(true);
  const [value, setValue] = useState('me');
  const options = [
    {
      label: 'Tất cả kho hàng',
      value: 'all',
      metadata: BoxMinimalistic,
    },
    {
      label: 'Kho hàng của tôi',
      value: 'me',
      metadata: BoxMinimalistic,
    },
  ];
  const handleSearchAll = () => {
    if (!isSearchForMe) return;
    setIsSearchForMe(false);
    handleChangeSearchParams({ isSearchForMe: false, page: 1 });
  };

  const handleSearchForMe = () => {
    if (isSearchForMe) return;
    setIsSearchForMe(true);
    handleChangeSearchParams({ isSearchForMe: true, page: 1 });
  };
  return (
    <div className={styles.task_button_search}>
      <AppSelect
        showSearch={false}
        allowClear={false}
        options={options}
        onChange={(_, option: any) => {
          if (option.value === 'all') {
            handleSearchAll();
          } else {
            handleSearchForMe();
          }
          setValue(option.value);
        }}
        value={value}
        prefix={
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="20"
            height="20"
            viewBox="0 0 20 20"
            fill="none"
          >
            <path
              fillRule="evenodd"
              clipRule="evenodd"
              d="M9.99935 1.0415C9.49541 1.0415 9.03139 1.16674 8.52333 1.37686C8.03275 1.57974 7.46295 1.87876 6.75343 2.25111L5.0305 3.15526C4.1597 3.61223 3.46281 3.97793 2.92474 4.33726C2.3673 4.70954 1.93795 5.10151 1.62528 5.63249C1.31367 6.16168 1.17348 6.7347 1.10626 7.41711C1.041 8.07949 1.04101 8.89413 1.04102 9.91864V10.081C1.04101 11.1055 1.041 11.9202 1.10626 12.5826C1.17348 13.265 1.31367 13.838 1.62528 14.3672C1.93795 14.8982 2.3673 15.2901 2.92474 15.6624C3.46279 16.0217 4.15962 16.3874 5.03037 16.8443L6.7534 17.7485C7.46291 18.1209 8.03275 18.4199 8.52333 18.6228C9.03139 18.8329 9.49541 18.9582 9.99935 18.9582C10.5033 18.9582 10.9673 18.8329 11.4754 18.6228C11.9659 18.4199 12.5357 18.1209 13.2453 17.7486L14.9682 16.8444C15.839 16.3875 16.5359 16.0217 17.074 15.6624C17.6314 15.2901 18.0608 14.8982 18.3734 14.3672C18.685 13.838 18.8252 13.265 18.8924 12.5826C18.9577 11.9202 18.9577 11.1056 18.9577 10.081V9.91863C18.9577 8.89412 18.9577 8.07948 18.8924 7.41711C18.8252 6.7347 18.685 6.16168 18.3734 5.63249C18.0608 5.10151 17.6314 4.70954 17.074 4.33726C16.5359 3.97793 15.839 3.61223 14.9682 3.15526L13.2453 2.25112C12.5358 1.87877 11.966 1.57974 11.4754 1.37686C10.9673 1.16674 10.5033 1.0415 9.99935 1.0415ZM7.30835 3.37157C8.04978 2.98248 8.56935 2.7105 9.00104 2.53197C9.42121 2.35821 9.7164 2.2915 9.99935 2.2915C10.2823 2.2915 10.5775 2.35821 10.9977 2.53197C11.4293 2.7105 11.9489 2.98248 12.6904 3.37157L14.357 4.24619C15.2651 4.72273 15.9031 5.05844 16.3798 5.37677C16.6149 5.53382 16.7997 5.67965 16.9489 5.82629L9.99935 9.30106L3.0498 5.82629C3.19898 5.67966 3.38378 5.53382 3.61895 5.37677C4.09563 5.05844 4.7336 4.72273 5.64169 4.24619L7.30835 3.37157ZM2.44742 6.92264C2.40533 7.10088 2.37352 7.30327 2.35023 7.53965C2.29172 8.13367 2.29102 8.88685 2.29102 9.9511V10.0486C2.29102 11.1128 2.29172 11.866 2.35023 12.46C2.40747 13.041 2.5162 13.4167 2.70241 13.7329C2.88758 14.0474 3.15541 14.3133 3.61895 14.6229C4.09563 14.9412 4.7336 15.2769 5.64169 15.7535L7.30835 16.6281C8.04978 17.0172 8.56935 17.2892 9.00104 17.4677C9.13735 17.5241 9.2605 17.5692 9.37435 17.6044V10.3861L2.44742 6.92264ZM10.6243 17.6044C10.7382 17.5692 10.8614 17.5241 10.9977 17.4677C11.4293 17.2892 11.9489 17.0172 12.6904 16.6281L14.357 15.7535C15.2651 15.2769 15.9031 14.9412 16.3798 14.6229C16.8433 14.3133 17.1111 14.0474 17.2963 13.7329C17.4825 13.4167 17.5912 13.041 17.6485 12.46C17.707 11.866 17.7077 11.1128 17.7077 10.0486V9.9511C17.7077 8.88685 17.707 8.13367 17.6485 7.53965C17.6252 7.30327 17.5934 7.10088 17.5513 6.92264L10.6243 10.3861V17.6044Z"
              fill="#FCFCFC"
            />
          </svg>
        }
        suffixIcon={
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="14"
            height="14"
            viewBox="0 0 14 14"
            fill="none"
          >
            <path
              fill-rule="evenodd"
              clip-rule="evenodd"
              d="M2.58449 4.96529C2.74174 4.78183 3.01793 4.76059 3.20139 4.91783L7 8.17379L10.7986 4.91783C10.9821 4.76059 11.2583 4.78183 11.4155 4.96529C11.5728 5.14874 11.5515 5.42494 11.3681 5.58218L7.28472 9.08218C7.12088 9.22262 6.87912 9.22262 6.71528 9.08218L2.63194 5.58218C2.44849 5.42494 2.42724 5.14874 2.58449 4.96529Z"
              fill="#FCFCFC"
            />
          </svg>
        }
        optionRender={(option: any) => {
          return (
            <>
              {option?.data?.metadata ? (
                <>
                  <img
                    src={option?.data?.metadata.src}
                    alt={option?.data?.label}
                    style={{ marginRight: '4px' }}
                  />{' '}
                  {option?.data?.label}
                  {value === option?.data?.value && (
                    <img
                      src={IconChecked.src}
                      style={{ position: 'absolute', right: 10 }}
                    />
                  )}
                </>
              ) : (
                option?.data?.label
              )}
            </>
          );
        }}
      />
    </div>
  );
};

export default memo(FilterSearch);

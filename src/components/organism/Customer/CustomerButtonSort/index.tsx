import React from 'react';
import { useIntl } from 'react-intl';

import AppSelect from 'components/atoms/AppSelect';

import useCustomerButtonSort from './useCustomerButtonSort';
import styles from './style.module.scss';

type CustomerButtonSortProps = {
  handleChangeSearchParams: (params: any) => void;
};
const CustomerButtonSort = (props: CustomerButtonSortProps) => {
  const { handleChangeSearchParams } = props;
  const { messages } = useIntl();
  const { value, sortOptions, handleChangeSort } = useCustomerButtonSort(
    handleChangeSearchParams,
  );
  return (
    <div className={styles.customer_button_sort}>
      <AppSelect
        allowClear={false}
        placeholder={messages['common.sort'] as string}
        options={sortOptions}
        onChange={handleChangeSort}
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
              fill-rule="evenodd"
              clip-rule="evenodd"
              d="M18.9583 5.8335C18.9583 6.17867 18.6785 6.4585 18.3333 6.4585L1.66668 6.4585C1.3215 6.4585 1.04168 6.17867 1.04168 5.8335C1.04168 5.48832 1.3215 5.2085 1.66668 5.2085L18.3333 5.2085C18.6785 5.2085 18.9583 5.48832 18.9583 5.8335Z"
              fill="#FCFCFC"
            />
            <path
              fill-rule="evenodd"
              clip-rule="evenodd"
              d="M16.4583 10C16.4583 10.3452 16.1785 10.625 15.8333 10.625L4.16668 10.625C3.8215 10.625 3.54168 10.3452 3.54168 10C3.54168 9.65482 3.8215 9.375 4.16668 9.375L15.8333 9.375C16.1785 9.375 16.4583 9.65482 16.4583 10Z"
              fill="#FCFCFC"
            />
            <path
              fill-rule="evenodd"
              clip-rule="evenodd"
              d="M13.9583 14.1665C13.9583 14.5117 13.6785 14.7915 13.3333 14.7915L6.66668 14.7915C6.3215 14.7915 6.04168 14.5117 6.04168 14.1665C6.04168 13.8213 6.3215 13.5415 6.66668 13.5415H13.3333C13.6785 13.5415 13.9583 13.8213 13.9583 14.1665Z"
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
                  <img src={option?.data?.metadata} alt={option?.data?.label} />{' '}
                  {option?.data?.label}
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

export default CustomerButtonSort;

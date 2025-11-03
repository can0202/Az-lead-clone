import React, { useState } from 'react';

import AppSelect from 'components/atoms/AppSelect';
import IconChecked from 'assets/customer/icon/Check.svg';
import BoxMinimalistic from 'assets/icon/BoxMinimalistic.svg';
import { IsSearchFor } from 'types/models/Inventory';

import styles from './style.module.scss';

type CartSearchForProps = {
  handleChangeSearchParams: (params: any) => void;
};

const CartSearchFor = (props: CartSearchForProps) => {
  const { handleChangeSearchParams } = props;
  const [value, setValue] = useState(IsSearchFor.ME);
  const options = [
    {
      label: 'Tất cả sản phẩm',
      value: IsSearchFor.ALL,
      metadata: BoxMinimalistic,
    },
    {
      label: 'Sản phẩm của tôi',
      value: IsSearchFor.ME,
      metadata: BoxMinimalistic,
    },
    {
      label: 'Sản phẩm phòng tôi',
      value: IsSearchFor.MY_EMPLOYEE,
      metadata: BoxMinimalistic,
    },
  ];
  const handleChange = (_, option: any) => {
    const value = option.value;
    handleChangeSearchParams({ isSearchFor: value, page: 1 });
    setValue(value);
  };
  return (
    <div className={styles.task_button_search}>
      <AppSelect
        showSearch={false}
        allowClear={false}
        options={options}
        onChange={handleChange}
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
              d="M9.99996 1.04175C9.49602 1.04175 9.032 1.16699 8.52394 1.3771C8.03336 1.57998 7.46356 1.87901 6.75404 2.25135L5.03111 3.15551C4.16031 3.61247 3.46343 3.97817 2.92535 4.33751C2.36791 4.70978 1.93856 5.10176 1.62589 5.63273C1.31428 6.16192 1.17409 6.73495 1.10687 7.41735C1.04161 8.07973 1.04162 8.89437 1.04163 9.91889V10.0813C1.04162 11.1058 1.04161 11.9204 1.10687 12.5828C1.17409 13.2652 1.31428 13.8382 1.62589 14.3674C1.93856 14.8984 2.36791 15.2904 2.92535 15.6627C3.4634 16.022 4.16023 16.3877 5.03098 16.8446L6.75401 17.7488C7.46352 18.1211 8.03336 18.4202 8.52394 18.6231C9.032 18.8332 9.49602 18.9584 9.99996 18.9584C10.5039 18.9584 10.9679 18.8332 11.476 18.6231C11.9666 18.4202 12.5363 18.1212 13.2459 17.7488L14.9688 16.8447C15.8396 16.3877 16.5365 16.022 17.0746 15.6627C17.632 15.2904 18.0614 14.8984 18.374 14.3674C18.6856 13.8382 18.8258 13.2652 18.8931 12.5828C18.9583 11.9204 18.9583 11.1058 18.9583 10.0813V9.91887C18.9583 8.89437 18.9583 8.07973 18.8931 7.41735C18.8258 6.73495 18.6856 6.16192 18.374 5.63273C18.0614 5.10176 17.632 4.70978 17.0746 4.33751C16.5365 3.97817 15.8396 3.61247 14.9688 3.1555L13.2459 2.25136C12.5364 1.87901 11.9666 1.57999 11.476 1.3771C10.9679 1.16699 10.5039 1.04175 9.99996 1.04175ZM7.30896 3.37181C8.05039 2.98273 8.56996 2.71074 9.00165 2.53222C9.42182 2.35845 9.71701 2.29175 9.99996 2.29175C10.2829 2.29175 10.5781 2.35845 10.9983 2.53222C11.43 2.71075 11.9495 2.98273 12.691 3.37181L14.3576 4.24644C15.2657 4.72298 15.9037 5.05868 16.3804 5.37702C16.6155 5.53407 16.8003 5.6799 16.9495 5.82653L9.99996 9.30131L3.05041 5.82653C3.19959 5.6799 3.38439 5.53407 3.61956 5.37702C4.09624 5.05868 4.73422 4.72298 5.6423 4.24644L7.30896 3.37181ZM2.44803 6.92289C2.40594 7.10112 2.37413 7.30352 2.35084 7.5399C2.29233 8.13391 2.29163 8.88709 2.29163 9.95134V10.0488C2.29163 11.1131 2.29233 11.8663 2.35084 12.4603C2.40808 13.0412 2.51681 13.4169 2.70302 13.7332C2.88819 14.0476 3.15602 14.3136 3.61956 14.6231C4.09624 14.9415 4.73422 15.2772 5.6423 15.7537L7.30896 16.6284C8.05039 17.0174 8.56996 17.2894 9.00165 17.4679C9.13796 17.5243 9.26111 17.5694 9.37496 17.6046V10.3863L2.44803 6.92289ZM10.625 17.6046C10.7388 17.5694 10.862 17.5243 10.9983 17.4679C11.43 17.2894 11.9495 17.0174 12.691 16.6284L14.3576 15.7537C15.2657 15.2772 15.9037 14.9415 16.3804 14.6231C16.8439 14.3136 17.1117 14.0476 17.2969 13.7332C17.4831 13.4169 17.5918 13.0412 17.6491 12.4603C17.7076 11.8663 17.7083 11.1131 17.7083 10.0488V9.95134C17.7083 8.88709 17.7076 8.13391 17.6491 7.5399C17.6258 7.30352 17.594 7.10112 17.5519 6.92288L10.625 10.3863V17.6046Z"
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
        // optionRender={(option: any) => {
        //   return (
        //     <>
        //       {option?.data?.metadata ? (
        //         <>
        //           <img src={option?.data?.metadata} alt={option?.data?.label} />{' '}
        //           {option?.data?.label}
        //         </>
        //       ) : (
        //         option?.data?.label
        //       )}
        //     </>
        //   );
        // }}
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

export default CartSearchFor;

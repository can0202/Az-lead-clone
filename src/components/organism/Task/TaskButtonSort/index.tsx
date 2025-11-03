import React, { memo } from 'react';
import { useIntl } from 'react-intl';

import AppSelect from 'components/atoms/AppSelect';
import AppControlAction from 'components/atoms/AppControlAction';

import useTaskButtonSort from './useTaskButtonSort';
import styles from './style.module.scss';

type TaskButtonSortProps = {
  handleChangeSearchParams: (params: any) => void;
};
const TaskButtonSort = (props: TaskButtonSortProps) => {
  const { handleChangeSearchParams } = props;
  const { messages } = useIntl();
  const { value, sortOptions, handleChangeSort } = useTaskButtonSort(
    handleChangeSearchParams,
  );
  return (
    <div className={styles.task_button_sort}>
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
              d="M18.958 5.83325C18.958 6.17843 18.6782 6.45825 18.333 6.45825L1.66634 6.45825C1.32116 6.45825 1.04134 6.17843 1.04134 5.83325C1.04134 5.48807 1.32116 5.20825 1.66634 5.20825L18.333 5.20825C18.6782 5.20825 18.958 5.48807 18.958 5.83325Z"
              fill="#FCFCFC"
            />
            <path
              fill-rule="evenodd"
              clip-rule="evenodd"
              d="M16.458 10C16.458 10.3452 16.1782 10.625 15.833 10.625L4.16634 10.625C3.82116 10.625 3.54134 10.3452 3.54134 10C3.54134 9.65482 3.82116 9.375 4.16634 9.375L15.833 9.375C16.1782 9.375 16.458 9.65482 16.458 10Z"
              fill="#FCFCFC"
            />
            <path
              fill-rule="evenodd"
              clip-rule="evenodd"
              d="M13.958 14.1667C13.958 14.5119 13.6782 14.7917 13.333 14.7917L6.66634 14.7917C6.32116 14.7917 6.04134 14.5119 6.04134 14.1667C6.04134 13.8216 6.32116 13.5417 6.66634 13.5417H13.333C13.6782 13.5417 13.958 13.8216 13.958 14.1667Z"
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

export default memo(TaskButtonSort);

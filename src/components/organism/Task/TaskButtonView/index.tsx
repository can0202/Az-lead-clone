/* eslint-disable jsx-a11y/alt-text */
/* eslint-disable @next/next/no-img-element */
import React, { memo, useState } from 'react';
import { message } from 'antd';

import IconViewTable from 'assets/icon/ViewTable.svg';
import IconViewKanban from 'assets/icon/ViewKanban.svg';
import IconChecked from 'assets/customer/icon/Check.svg';
import { VIEW_MODE } from 'modules/takManagement/Task/types';
import AppSelect from 'components/atoms/AppSelect';

import styles from './style.module.scss';

type TaskButtonViewProps = {
  isDashboard: boolean;
  handleChangeViewMode: (target: VIEW_MODE, callback?: () => void) => void;
};

const TaskButtonView = (props: TaskButtonViewProps) => {
  const { isDashboard, handleChangeViewMode } = props;
  const [value, setValue] = useState(VIEW_MODE.LIST);

  const options = [
    {
      label: 'Xem bảng',
      value: VIEW_MODE.LIST,
      metadata: IconViewTable,
    },
    {
      label: 'Xem kanban',
      value: VIEW_MODE.KANBAN,
      metadata: IconViewKanban,
    },
  ];
  return (
    <div className={styles.task_button_view}>
      <AppSelect
        showSearch={false}
        allowClear={false}
        options={options}
        onChange={(_, option: any) => {
          handleChangeViewMode(option.value, () => {
            setValue(option.value);
          });
        }}
        value={value}
        prefix={
          value === VIEW_MODE.LIST ? (
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="20"
              height="20"
              viewBox="0 0 20 20"
              fill="none"
            >
              <path
                d="M6.66666 2.5H2.49999C2.03975 2.5 1.66666 2.8731 1.66666 3.33333V7.5M6.66666 2.5H17.5C17.9602 2.5 18.3333 2.8731 18.3333 3.33333V7.5M6.66666 2.5V7.5M6.66666 17.5H17.5C17.9602 17.5 18.3333 17.1269 18.3333 16.6667V12.5M6.66666 17.5H2.49999C2.03975 17.5 1.66666 17.1269 1.66666 16.6667V12.5M6.66666 17.5V12.5M1.66666 12.5V7.5M1.66666 12.5H6.66666M1.66666 7.5H6.66666M18.3333 7.5V12.5M18.3333 7.5H6.66666M18.3333 12.5H6.66666M6.66666 12.5V7.5"
                stroke="#FCFCFC"
              />
            </svg>
          ) : (
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="20"
              height="20"
              viewBox="0 0 20 20"
              fill="none"
            >
              <path
                d="M7.22218 2.5H2.49996C2.03972 2.5 1.66663 2.8731 1.66663 3.33333V9.16667C1.66663 9.6269 2.03972 10 2.49996 10H7.22218M7.22218 2.5H12.7777M7.22218 2.5V10M7.22218 2.5V16.6667M12.7777 2.5H17.5C17.9602 2.5 18.3333 2.8731 18.3333 3.33333V13.8542C18.3333 14.3144 17.9602 14.6875 17.5 14.6875M12.7777 2.5V14.6875M12.7777 2.5V16.6667M12.7777 2.5L12.7783 13.8542C12.7783 14.3144 13.1514 14.6875 13.6116 14.6875L17.5 14.6875M12.7777 16.6667V14.6875M12.7777 16.6667C12.7777 17.1269 12.4046 17.5 11.9444 17.5H8.05552C7.59528 17.5 7.22218 17.1269 7.22218 16.6667M12.7777 14.6875H17.5M7.22218 10V16.6667"
                stroke="#FCFCFC"
              />
            </svg>
          )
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

export default memo(TaskButtonView);

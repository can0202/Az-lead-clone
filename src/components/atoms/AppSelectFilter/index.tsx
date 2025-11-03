import React from 'react';
import { Image } from 'antd';
import { SelectProps } from 'antd/lib';

import IconChecked from 'assets/customer/icon/Check.svg';

import AppSelect from '../AppSelect';

type AppSelectFilterProps = {
  options: Array<{
    label: string;
    value: React.ReactNode | string;
    metadata?: any;
  }>;
  suffixIcon?: React.ReactNode | string;
  defaultValue?: {
    label: string;
    value: React.ReactNode | string;
    metadata?: any;
  };

  handleChange?: any;
};

const AppSelectFilter = (props: AppSelectFilterProps & SelectProps) => {
  const { options, suffixIcon, defaultValue, handleChange } = props;
  const [prefix, setPrefix] = React.useState(defaultValue?.icon);
  const [value, setValue] = React.useState(defaultValue?.value);
  return (
    <AppSelect
      showSearch={false}
      allowClear={false}
      options={options}
      value={value}
      prefix={prefix}
      onChange={(_, option: any) => {
        setPrefix(option?.icon);
        setValue(option?.value);
      }}
      suffixIcon={suffixIcon}
      // optionRender={(option: any) => {
      //   return (
      //     <>
      //       {option?.data?.metadata ? (
      //         <>
      //           <Image
      //             src={option?.data?.metadata.src}
      //             alt=""
      //             style={{ marginRight: '4px' }}
      //             preview={false}
      //           />{' '}
      //           {option?.data?.label}
      //           {value === option?.data?.value && (
      //             <Image
      //               src={IconChecked.src}
      //               alt=""
      //               style={{ position: 'absolute', right: 10 }}
      //               preview={false}
      //             />
      //           )}
      //         </>
      //       ) : (
      //         option?.data?.label
      //       )}
      //     </>
      //   );
      // }}
    />
  );
};

export default AppSelectFilter;

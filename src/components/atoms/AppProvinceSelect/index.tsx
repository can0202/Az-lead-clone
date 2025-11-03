import { SelectProps } from 'antd/lib';
import React, { useEffect, useState } from 'react';

import { onGetProvinces } from 'redux/actions/Categories';
import { getOptionsByValues } from 'utils/ObjectHelper';
import { SelectOptionProps } from 'types/object';

import AppSelect from '../AppSelect';

const AppProvinceSelect = (props: SelectProps) => {
  const [options, setOptions] = useState<{ value: string; label: string }[]>(
    [],
  );
  const [loading, setLoading] = useState(false);
  useEffect(() => {
    const fetchProvince = async () => {
      setLoading(true);
      const res = await onGetProvinces();
      const options: Array<SelectOptionProps> = getOptionsByValues(res || []);
      setOptions(options);
      setLoading(false);
    };
    fetchProvince();
  }, []);
  return (
    <AppSelect
      {...props}
      loading={loading}
      showSearch
      options={options}
      // onChange={handleChangeSelect}
    />
  );
};

export default AppProvinceSelect;

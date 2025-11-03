import { Select } from 'antd';
import { SelectProps } from 'antd/lib';
import React, { useEffect, useState } from 'react';
import { useDispatch } from 'react-redux';

import { onGetPickListByCode } from 'redux/actions/PickList';
import { getOptionsByValues } from 'utils/ObjectHelper';
import { SelectOptionProps } from 'types/object';

import AppSelect from '../AppSelect';
import styles from './style.module.scss';

const AppAsyncSelect = (props: SelectProps) => {
  const { Option } = Select;
  const dispatch = useDispatch();
  const { id } = props;
  const [options, setOptions] = useState<{ value: string; label: string }[]>(
    [],
  );
  const [loading, setLoading] = useState(false);
  useEffect(() => {
    if (!id) return;
    const getOptions = async (pickLickCode: string) => {
      setLoading(true);
      const res: any = await dispatch(onGetPickListByCode(pickLickCode));
      const pickListOptions: Array<any> = res?.configPickListOptions || [];
      const options: Array<SelectOptionProps> =
        getOptionsByValues(pickListOptions);
      setOptions(options);
      setLoading(false);
    };
    getOptions(id);
  }, [id]);
  return (
    <AppSelect {...props} loading={loading} showSearch options={options} />
  );
};

export default AppAsyncSelect;

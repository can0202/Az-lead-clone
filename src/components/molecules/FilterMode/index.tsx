import React, { useEffect, useState } from 'react';

import AppButton from 'components/atoms/AppButton';
import IntlMessages from '@crema/utility/IntlMessages';

import styles from './style.module.scss';

type FilterModeProps = {
  firstLabelId: string;
  secondLabelId: string;
  defaultValue?: boolean;
  onChange?: (value: boolean) => void;
};

const FilterMode = (props: FilterModeProps) => {
  const { firstLabelId, secondLabelId, defaultValue = true, onChange } = props;

  const [firstMode, setFirstMode] = useState(defaultValue);

  useEffect(() => {
    setFirstMode(defaultValue);
  }, [defaultValue]);

  const handleChooseFirstMode = () => {
    if (firstMode) return;
    setFirstMode(true);
    onChange?.(true);
  };

  const handleChooseSecondMode = () => {
    if (!firstMode) return;
    setFirstMode(false);
    onChange?.(false);
  };
  return (
    <div className={styles.filter_mode}>
      <AppButton
        type={firstMode ? 'primary' : 'text'}
        onClick={handleChooseFirstMode}
      >
        <IntlMessages id={firstLabelId} />
      </AppButton>
      <AppButton
        type={firstMode ? 'text' : 'primary'}
        onClick={handleChooseSecondMode}
      >
        <IntlMessages id={secondLabelId} />
      </AppButton>
    </div>
  );
};

export default FilterMode;

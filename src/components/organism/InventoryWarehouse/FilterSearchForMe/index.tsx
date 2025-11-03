import React, { useState } from 'react';

import AppButton from 'components/atoms/AppButton';

import styles from './style.module.scss';

type TaskButtonSearchProps = {
  handleChangeSearchParams: (params: any) => void;
};

const FilterSearchForMe = (props: TaskButtonSearchProps) => {
  const { handleChangeSearchParams } = props;
  const [isSearchForMe, setIsSearchForMe] = useState(false);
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
      <AppButton
        type={isSearchForMe ? 'default' : 'primary'}
        onClick={handleSearchAll}
      >
        Tất cả
      </AppButton>
      <AppButton
        type={isSearchForMe ? 'primary' : 'default'}
        onClick={handleSearchForMe}
      >
        Của tôi
      </AppButton>
    </div>
  );
};

export default FilterSearchForMe;

import { memo } from 'react';
import { FormInstance } from 'antd';

import AppProgress from 'components/molecules/AppProgress';
import { saveState, loadState } from 'utils/LocalStore';

import Step1 from './Step1';
import Step2 from './Step2';
import useInventoriesAdd from './useInventoriesAdd';

type PropsTypes = {
  info: any;
  formStep1: FormInstance;
  formStep2: FormInstance;
  current: number;
  setCurrent?: (value: number) => void;
  setDisabled: (value: boolean) => void;
  setLoading: (value: boolean) => void;
};
const InventoriesAdd = (props: PropsTypes) => {
  const {
    info,
    current = 0,
    formStep1,
    formStep2,
    setDisabled,
    setLoading,
  } = props;
  const { items } = useInventoriesAdd();
  const handleSetFormData = (dataItems: Array<{ key: string; value: any }>) => {
    const { draftString } = info;
    let dataDraft = { ...loadState(draftString) };
    dataItems?.forEach((item) => {
      dataDraft = {
        ...dataDraft,
        [item.key]: item.value,
      };
    });
    saveState(draftString, dataDraft);
  };

  return (
    <div>
      <AppProgress current={current} items={items} />
      <div className={current == 0 ? 'block-display' : 'none-display'}>
        <Step1
          info={info}
          form={formStep1}
          handleSetFormData={handleSetFormData}
          setDisabled={setDisabled}
          setLoading={setLoading}
        />
      </div>
      <div className={current == 1 ? 'block-display' : 'none-display'}>
        <Step2
          current={current}
          info={info}
          form={formStep2}
          handleSetFormData={handleSetFormData}
          setDisabled={setDisabled}
        />
      </div>
    </div>
  );
};

export default memo(InventoriesAdd);

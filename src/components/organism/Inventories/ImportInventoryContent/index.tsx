import AppProgress from 'components/molecules/AppProgress';
import { AppModalProps } from 'components/molecules/AppModalV3';

import Step1 from './Step1';
import Step2 from './Step2';
import useImportInventoryContent from './useImportInventoryContent';

type PropsTypes = {
  info: any;
  current: number;
  setCurrent?: (value: number) => void;
  handleChangeModalProps: (value: AppModalProps) => void;
};
const ImportInventoryContent = (props: PropsTypes) => {
  const { info, current, handleChangeModalProps } = props;

  const { items } = useImportInventoryContent();

  return (
    <>
      <AppProgress current={current} items={items} />
      <div className={current == 0 ? 'block-display' : 'none-display'}>
        <Step1 info={info} handleChangeModalProps={handleChangeModalProps} />
      </div>
      <div className={current == 1 ? 'block-display' : 'none-display'}>
        <Step2 current={current} />
      </div>
    </>
  );
};

export default ImportInventoryContent;

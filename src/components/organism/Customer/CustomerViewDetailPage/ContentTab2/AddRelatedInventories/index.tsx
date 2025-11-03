import ChooseInventoryModal from 'components/organism/SalesProgram/ChooseInventoryModal';
import AppButtonIconAdd from 'components/atoms/AppButtonIconAdd';

import useAddRelatedTask from './useAddRelatedInventories';
type PropsTypes = {
  record: any;
  handleChangeSearchParams: (params: any) => void;
};
const AddRelatedInventories = (props: PropsTypes) => {
  const { record, handleChangeSearchParams } = props;
  const { info, isOpen, setIsOpen, setInfo, handleAddRelatedTask } =
    useAddRelatedTask(record, handleChangeSearchParams);
  return (
    <div>
      <ChooseInventoryModal info={info} isOpen={isOpen} setIsOpen={setIsOpen} />
      <AppButtonIconAdd onClick={handleAddRelatedTask} />
    </div>
  );
};
export default AddRelatedInventories;

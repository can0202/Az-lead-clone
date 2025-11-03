import ChooseInventoryModal from 'components/organism/SalesProgram/ChooseInventoryModal';
// import AppButtonIconAdd from 'components/atoms/AppButtonIconAdd';
import AppButtonIconAdd2 from 'components/atoms/AppButtonIconAdd2';
import AppButtonIconAdd from 'components/atoms/AppButtonIconAdd';
import AppButton from 'components/atoms/AppButton';

import useAddRelatedTask from './useAddRelatedInventories';
type PropsTypes = {
  record: any;
  handleChangeSearchParams: (params: any) => void;
  style?: any;
};
const AddRelatedInventories = (props: PropsTypes) => {
  const { record, handleChangeSearchParams, style } = props;
  const { info, isOpen, setIsOpen, handleAddRelatedTask } = useAddRelatedTask(
    record,
    handleChangeSearchParams,
  );
  return (
    <div>
      <ChooseInventoryModal info={info} isOpen={isOpen} setIsOpen={setIsOpen} />
      <AppButton
        type="primary"
        onClick={handleAddRelatedTask}
        style={{ width: 'auto' }}
      >
        Thêm
      </AppButton>
    </div>
  );
};
export default AddRelatedInventories;

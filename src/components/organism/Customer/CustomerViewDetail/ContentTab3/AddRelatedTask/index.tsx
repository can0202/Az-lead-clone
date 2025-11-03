import TaskModal from 'components/organism/Task/TaskModal';
import AppButton from 'components/atoms/AppButton';

import useAddRelatedTask from './useAddRelatedTask';
type PropsTypes = {
  record: any;
  handleChangeSearchParams: (params: any) => void;
};
const AddRelatedTask = (props: PropsTypes) => {
  const { record, handleChangeSearchParams } = props;
  const { info, isOpen, setIsOpen, handleAddRelatedTask } = useAddRelatedTask(
    record,
    handleChangeSearchParams,
  );

  return (
    <div>
      <TaskModal info={info} isOpen={isOpen} setIsOpen={setIsOpen} />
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
export default AddRelatedTask;

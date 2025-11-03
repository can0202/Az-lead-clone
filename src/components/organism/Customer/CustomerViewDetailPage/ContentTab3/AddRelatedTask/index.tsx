import TaskModal from 'components/organism/Task/TaskModal';
import AppButtonIconAdd from 'components/atoms/AppButtonIconAdd';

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
      <AppButtonIconAdd onClick={handleAddRelatedTask} />
    </div>
  );
};
export default AddRelatedTask;

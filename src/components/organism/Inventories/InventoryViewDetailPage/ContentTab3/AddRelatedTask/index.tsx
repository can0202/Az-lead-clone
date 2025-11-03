import TaskModal from 'components/organism/Task/TaskModal';
import AppAddButton from 'components/atoms/AppAddButton';

import useAddRelatedTask from './useAddRelatedTask';
type PropsTypes = {
  record: any;
  handleChangeSearchParams: (params: any) => void;
};
const AddRelatedTask = (props: PropsTypes) => {
  const { record, handleChangeSearchParams } = props;
  const { info, isOpen, setIsOpen, setInfo, handleAddRelatedTask } =
    useAddRelatedTask(record, handleChangeSearchParams);
  return (
    <>
      <TaskModal info={info} isOpen={isOpen} setIsOpen={setIsOpen} />
      <AppAddButton type="primary" onClick={handleAddRelatedTask} />
    </>
  );
};
export default AddRelatedTask;

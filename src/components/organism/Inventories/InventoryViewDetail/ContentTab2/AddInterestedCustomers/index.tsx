import AppAddButton from 'components/atoms/AppAddButton';

import useAddRelatedTask from './useAddRelatedTask';
import InterestedCustomersModal from '../InterestedCustomersModal';
type PropsTypes = {
  record: any;
  handleChangeSearchParams: (params: any) => void;
};
const AddInterestedCustomers = (props: PropsTypes) => {
  const { record, handleChangeSearchParams } = props;
  const { info, isOpen, setIsOpen, setInfo, handleAddRelatedTask } =
    useAddRelatedTask(record, handleChangeSearchParams);
  return (
    <>
      <InterestedCustomersModal
        info={info}
        isOpen={isOpen}
        setIsOpen={setIsOpen}
      />
      <AppAddButton
        type="primary"
        onClick={handleAddRelatedTask}
        text={'Thêm'}
      />
    </>
  );
};
export default AddInterestedCustomers;

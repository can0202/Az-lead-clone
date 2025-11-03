import AppModalV3 from 'components/molecules/AppModalV3';
import useResize from 'hook/useResize';
import useViewportHeight from 'hook/useViewportHeight';

import useAddEmployeeModal from './useAddEmployeeModal';
import EmployeeSelectTable from '../EmployeeSelectTable';

type AddEmployeeModalProps = {
  info: any;
  isOpen: boolean;
  setIsOpen: (isOpen: boolean) => void;
};
const AddEmployeeModal = (props: AddEmployeeModalProps) => {
  const { info, isOpen, setIsOpen } = props;
  const isMobile = useResize(767);
  const viewPort = useViewportHeight();
  const { modalProps, dataSource, setDataSource, handleSubmit, handleClose } =
    useAddEmployeeModal(info, setIsOpen);

  return (
    <AppModalV3
      open={isOpen}
      onOk={handleSubmit}
      onCancel={handleClose}
      onClosable={handleClose}
      width={720}
      styles={{
        body: {
          height: isMobile ? 'auto' : 'calc(100vh - 490px)',
          overflow: 'hidden',
        },
      }}
      {...modalProps}
    >
      <EmployeeSelectTable
        departmentRecord={info?.record}
        dataSource={dataSource}
        setDataSource={setDataSource}
      />
    </AppModalV3>
  );
};
export default AddEmployeeModal;

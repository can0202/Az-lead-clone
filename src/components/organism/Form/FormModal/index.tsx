import { ActionType } from 'shared/constants/AppVariables';
import AppModalV3 from 'components/molecules/AppModalV3';
import useViewportHeight from 'hook/useViewportHeight';

import useFormModal from './useFormModal';
import FormViewDetail from '../FormViewDetail';
import FormAddAndUpdate from '../FormAddAndUpdate';

type PropsTypes = {
  info: any;
  isOpen: boolean;
  setIsOpen: (isOpen: boolean) => void;
  handleClose?: () => void;
  zIndex?: number;
};
const FormModal = (props: PropsTypes) => {
  const { info, isOpen, setIsOpen } = props;
  const viewPort = useViewportHeight();
  const { type, record } = info;
  const {
    form,
    modalProps,
    handleSubmit,
    handleClose,
    handleCheckFormData,
    propertySelectedRows,
    setPropertySelectedRows,
    isInUse,
  } = useFormModal(info, setIsOpen);

  return (
    <>
      <AppModalV3
        {...modalProps}
        open={isOpen}
        onOk={handleSubmit}
        onCancel={handleClose}
        onClosable={handleClose}
        width={type === ActionType.VIEW ? 720 : 1200}
        styles={{
          body: {
            height:
              info?.type === ActionType.VIEW
                ? `${viewPort - 300}px`
                : 'calc(-295px + 100vh)',
            overflow: info?.type === ActionType.VIEW ? 'hidden' : 'auto',
          },
        }}
      >
        {type === ActionType.VIEW ? (
          <FormViewDetail record={record} />
        ) : (
          <FormAddAndUpdate
            info={info}
            form={form}
            isInUse={isInUse}
            handleSubmit={handleSubmit}
            handleCheckFormData={handleCheckFormData}
            propertySelectedRows={propertySelectedRows}
            setPropertySelectedRows={setPropertySelectedRows}
          />
        )}
      </AppModalV3>
    </>
  );
};

export default FormModal;

import { useIntl } from 'react-intl';

import { ActionType } from 'shared/constants/AppVariables';
import AppModalV3 from 'components/molecules/AppModalV3';

import useInventoryWarehouseModal from './useInventoryWarehouseModal';
import WarehouseViewDetail from '../WarehouseViewDetail';
import WarehouseAddAndUpdate from '../WarehouseAddAndUpdate';

type PropsTypes = {
  info: any;
  isOpen: boolean;
  setIsOpen: (isOpen: boolean) => void;
  handleClose?: () => void;
  zIndex?: number;
};
const InventoryWarehouseModal = (props: PropsTypes) => {
  const { info, isOpen, setIsOpen } = props;
  const { type } = info;

  const { form, handleSubmit, handleClose, handleFieldsChange, modalConfig } =
    useInventoryWarehouseModal(info, setIsOpen);

  const { messages } = useIntl();
  return (
    <AppModalV3
      open={isOpen}
      onOk={handleSubmit}
      onCancel={handleClose}
      onClosable={handleClose}
      width={480}
      {...modalConfig}
    >
      {type == ActionType.VIEW ? (
        <WarehouseViewDetail record={info.record} />
      ) : (
        <WarehouseAddAndUpdate
          form={form}
          info={info}
          handleFieldsChange={handleFieldsChange}
        />
      )}
    </AppModalV3>
  );
};

export default InventoryWarehouseModal;

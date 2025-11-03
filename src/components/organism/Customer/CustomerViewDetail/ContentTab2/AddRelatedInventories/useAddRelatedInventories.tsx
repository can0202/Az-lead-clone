import { useState } from 'react';
import { useDispatch } from 'react-redux';

import { ChooseInventoryType } from 'components/organism/SalesProgram/ChooseInventoryModal';
import { onGetAllInterestedInventoriesByCustomer } from 'redux/actions/Customer';

const useAddRelatedInventories = (
  record: any,
  handleChangeSearchParams: (params: any) => void,
) => {
  const dispatch = useDispatch();
  const [info, setInfo] = useState<any>({
    draftString: '',
    type: '',
    action: () => {},
    record: null,
    lanesInfo: null,
  });
  const [isOpen, setIsOpen] = useState(false);
  const handleAddRelatedTask = async () => {
    const customerCode = record?.code;
    const res: any = await dispatch(
      onGetAllInterestedInventoriesByCustomer(customerCode),
    );
    const info = {
      type: ChooseInventoryType.ADD_INVETORY_INTEREST,
      action: () => {
        handleChangeSearchParams({ page: 1 });
      },
      record: {
        ...record,
        inventoryInterested: res || [],
      },
    };
    setInfo(info);
    setIsOpen(true);
  };
  return {
    info,
    isOpen,
    setIsOpen,
    setInfo,
    handleAddRelatedTask,
  };
};

export default useAddRelatedInventories;

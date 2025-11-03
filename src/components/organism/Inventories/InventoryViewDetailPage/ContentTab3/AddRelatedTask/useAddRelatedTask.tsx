import { useState } from 'react';

import { ActionType } from 'shared/constants/AppVariables';
import { GetOptionByCodeName } from 'utils/ObjectHelper';

const useAddRelatedTask = (
  record: any,
  handleChangeSearchParams: (params: any) => void,
) => {
  const [info, setInfo] = useState<any>({
    draftString: '',
    type: '',
    action: () => {},
    record: null,
    lanesInfo: null,
  });
  const [isOpen, setIsOpen] = useState(false);
  const handleAddRelatedTask = () => {
    const inventories = GetOptionByCodeName(record);
    const info: any = {
      draftString: '',
      type: ActionType.ADD,
      action: () => {
        setIsOpen(false);
        handleChangeSearchParams({
          page: 1,
        });
      },
      record: null,
      lanesInfo: {
        inventories: inventories,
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

export default useAddRelatedTask;

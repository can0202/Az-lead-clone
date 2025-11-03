import { useIntl } from 'react-intl';
import { useDispatch } from 'react-redux';
import { Dispatch, memo, SetStateAction, useEffect, useState } from 'react';
import { Form } from 'antd';

import { loadState } from 'utils/LocalStore';
import { ActionType } from 'shared/constants/AppVariables';
import { onCreateInventory, onUpdateInventory } from 'redux/actions/Inventory';
import AppTitleLable from 'components/atoms/AppTitleLable';
import AppModalV3 from 'components/molecules/AppModalV3';

import InventoriesAdd from '../InventoriesAdd';

type PropsTypes = {
  info: any;
  isOpen: boolean;
  setIsOpen: Dispatch<SetStateAction<boolean>>;
};

const InventoryModal = (props: PropsTypes) => {
  const dispatch = useDispatch();
  const { messages } = useIntl();
  const [formStep1] = Form.useForm();
  const [formStep2] = Form.useForm();
  const { info, isOpen, setIsOpen } = props;
  const [disabled, setDisabled] = useState(true);
  const [submitText, setSubmitText] = useState<any>();
  const [closeText, setCloseText] = useState<any>();
  const [current, setCurrent] = useState(0);
  const [loading, setLoading] = useState(false);
  const { record, type } = info;
  const handleRemoveState = (): void => {
    setCurrent(0);
    setIsOpen(false);
    setDisabled(true);
    formStep1.resetFields();
    formStep2.resetFields();
  };

  const handleSubmit = async (): Promise<void> => {
    if (current === 1) {
      const { draftString, type } = info;
      const draft = loadState(draftString);
      setLoading(true);
      const formData = {
        ...formStep1.getFieldsValue(),
        ...formStep2.getFieldsValue(),
        code: draft?.code,
        inventoryWarehouse: draft?.inventoryWarehouse,
        propertyList: draft?.propertyList,
        labelChecked: draft?.labelChecked,
        thumbnailImages: draft?.thumbnailImages,
        inventoryImages: draft?.inventoryImages,
      };

      let res: any = null;
      switch (type) {
        case ActionType.ADD:
          res = await dispatch(onCreateInventory(formData));
          break;
        case ActionType.EDIT:
          res = await dispatch(onUpdateInventory(formData));
          break;
        default:
          break;
      }
      setLoading(false);
      if (res) {
        info.action();
        handleRemoveState();
        localStorage.removeItem(draftString);
      }
      return;
    }
    setCurrent(current + 1);
  };

  const handleClose = (): void => {
    if (current == 0) {
      handleRemoveState();
      return;
    }
    setCurrent(current - 1);
  };

  useEffect(() => {
    if (!type) return;
    let closeText = '';
    let continueText = '';
    if (current == 0) {
      closeText = messages['common.cancel'] as string;
      continueText = messages['common.continue'] as string;
    } else {
      closeText = messages['common.back'] as string;
      switch (type) {
        case ActionType.ADD:
          continueText = messages['common.finish'] as string;
          break;
        case ActionType.EDIT:
          continueText = messages['common.save'] as string;
          break;
      }
    }
    setCloseText(closeText);
    setSubmitText(continueText);
  }, [current, info]);

  const getTitle = () => {
    switch (type) {
      case ActionType.ADD: {
        return messages['common.addInventory'] as string;
      }
      case ActionType.EDIT: {
        return messages['common.editInventory'] as string;
      }
      default:
        return '';
    }
  };

  return (
    <AppModalV3
      title={
        <AppTitleLable
          title={getTitle()}
          recordTitle={
            type == ActionType.ADD
              ? record?.inventoryWarehouse?.code
              : record?.code
          }
        />
      }
      open={isOpen}
      okText={submitText as string}
      cancelText={closeText as string}
      onOk={handleSubmit}
      onCancel={handleClose}
      onClosable={handleRemoveState}
      disabled={disabled}
      confirmLoading={loading}
      isFullScreen={true}
    >
      <InventoriesAdd
        info={info}
        formStep1={formStep1}
        formStep2={formStep2}
        current={current}
        setCurrent={setCurrent}
        setDisabled={setDisabled}
        setLoading={setLoading}
      />
    </AppModalV3>
  );
};

export default memo(InventoryModal);

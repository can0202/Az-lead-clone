import { Form } from 'antd';
import { useCallback, useEffect, useState } from 'react';
import { useDispatch } from 'react-redux';
import { useIntl } from 'react-intl';

import { AppModalProps } from 'components/molecules/AppModalV3';
import { loadState, saveState } from 'utils/LocalStore';
import { onCreateInventory, onUpdateInventory } from 'redux/actions/Inventory';
import { ActionType } from 'shared/constants/AppVariables';

import { InfoType } from '.';

const useProductsAddAndUpdate = (
  info: InfoType,
  open: boolean,
  setOpen: (isOpen: boolean) => void,
) => {
  const { type, record, action } = info;
  const dispatch = useDispatch();
  const [form1] = Form.useForm();
  const [form2] = Form.useForm();
  const { messages } = useIntl();
  const [modalProps, setModalProps] = useState<AppModalProps>({
    disabled: true,
  });
  const [current, setCurrent] = useState(0);
  const [draftString, setDraftString] = useState('');
  const items = [
    {
      title: 'Thông tin',
      description: '',
    },
    {
      title: 'Hình ảnh và video',
      description: '',
    },
  ];

  const getTitle = () => {
    if (type === ActionType.ADD) {
      return messages['common.addInventory'] as string;
    }
    return messages['common.updateInventory'] as string;
  };

  const handleSubmit = async (): Promise<void> => {
    if (current === 1) {
      const draftString =
        type === ActionType.ADD ? 'add-product' : 'update-product';
      setModalProps((prev) => ({ ...prev, confirmLoading: true }));
      const draft = loadState(draftString);
      const formData = {
        ...form1.getFieldsValue(),
        ...form2.getFieldsValue(),
        code: record?.code,
        inventoryWarehouse: {
          code: draft?.inventoryWarehouse,
        },
        propertyList: draft?.propertyList,
        labelChecked: draft?.labelChecked,
        thumbnailImages: draft?.thumbnailImages,
        inventoryImages: draft?.inventoryImages,
      };
      let res: any;
      if (type === ActionType.ADD) {
        res = await dispatch(onCreateInventory(formData));
      } else {
        res = await dispatch(onUpdateInventory(formData));
      }
      setModalProps((prev) => ({
        ...prev,
        confirmLoading: false,
      }));
      if (res) {
        localStorage.removeItem(draftString);
        handleClosable();
        action();
      }
      return;
    }

    setCurrent(current + 1);
  };

  const handleClose = (): void => {
    if (current == 0) {
      setOpen(false);
      return;
    }
    setCurrent(current - 1);
  };

  const handleClosable = (): void => {
    setOpen(false);
    setCurrent(0);
  };

  useEffect(() => {
    let closeText = '';
    let continueText = '';
    if (current == 0) {
      closeText = messages['common.cancel'] as string;
      continueText = messages['common.continue'] as string;
    } else {
      closeText = messages['common.back'] as string;
      continueText = messages['common.finish'] as string;
    }
    setModalProps((prev) => ({
      ...prev,
      okText: continueText,
      cancelText: closeText,
    }));
  }, [current, messages]);

  useEffect(() => {
    const type = info?.type;
    if (type === ActionType.ADD) {
      setDraftString('add-product');
    } else {
      setDraftString('update-product');
    }
  }, [info]);

  const handleChangeModalProps = useCallback((values: AppModalProps) => {
    setModalProps((prev) => ({ ...prev, ...values }));
  }, []);

  const handleSetFormData = (dataItems: Array<{ key: string; value: any }>) => {
    const draftString =
      type === ActionType.ADD ? 'add-product' : 'update-product';
    let dataDraft = { ...loadState(draftString) };
    dataItems?.forEach((item) => {
      dataDraft = {
        ...dataDraft,
        [item.key]: item.value,
      };
    });
    saveState(draftString, dataDraft);
  };

  return {
    getTitle,
    modalProps,
    current,
    form1,
    form2,
    items,
    handleChangeModalProps,
    handleSubmit,
    handleClose,
    handleClosable,
    handleSetFormData,
  };
};

export default useProductsAddAndUpdate;

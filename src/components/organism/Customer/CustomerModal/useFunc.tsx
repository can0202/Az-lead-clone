import { Form } from 'antd';
import { useCallback, useEffect, useState } from 'react';
import { useIntl } from 'react-intl';
import { useDispatch } from 'react-redux';

import { onCreateCustomer, onUpdateCustomer } from 'redux/actions/Customer';
import { ActionType } from 'shared/constants/AppVariables';
import { loadState, removeState } from 'utils/LocalStore';
import AppTitleLable from 'components/atoms/AppTitleLable';
import { AppModalProps } from 'components/molecules/AppModalV3';

const usePropertyModal = (
  info: any,
  isOpen: boolean,
  setIsOpen: (isOpen: boolean) => void,
) => {
  const dispatch = useDispatch();
  const { messages } = useIntl();
  const [form] = Form.useForm();
  const [fileList, setFileList] = useState<Array<any>>([]);
  const [modalProps, setModalProps] = useState<AppModalProps>();

  const handleSetInitialModal = useCallback(
    (type: string) => {
      const modalProps: Record<any, AppModalProps> = {
        [ActionType.ADD]: {
          title: messages['common.addCustomer'] as string,
          okText: messages['common.save'] as string,
          cancelText: messages['common.cancel'] as string,
          disabled: true,
        },
        [ActionType.EDIT]: {
          title: (
            <AppTitleLable
              title={'common.editCustomer'}
              recordTitle={info?.record?.code}
            />
          ),
          okText: messages['common.save'] as string,
          cancelText: messages['common.cancel'] as string,
          disabled: false,
        },
        [ActionType.VIEW]: {
          title: (
            <AppTitleLable
              title={'common.viewDetailCustomer'}
              recordTitle={info?.record?.code}
            />
          ),
          okText: messages['common.close'] as string,
          cancelText: '',
          disabled: false,
        },
      };
      setModalProps(modalProps[type]);
    },
    [info?.record?.code, messages],
  );

  useEffect(() => {
    if (info && isOpen) {
      const { type } = info;
      handleSetInitialModal(type);
    }
  }, [info, isOpen, handleSetInitialModal]);

  const handleSubmit = async (): Promise<void> => {
    const { draftString, type, record } = info;
    handleChangeModalProps({ confirmLoading: true });
    let res: any = null;
    switch (type) {
      case ActionType.ADD: {
        const payload = {
          ...loadState(draftString),
          fileAttachments: fileList,
        };
        res = await dispatch(onCreateCustomer(payload));
        break;
      }

      case ActionType.EDIT:
        const payload = {
          customerCode: record.code,
          ...loadState(draftString),
          fileAttachments: fileList,
        };
        res = await dispatch(onUpdateCustomer(payload));
        break;
      case ActionType.VIEW:
        setIsOpen(false);
        break;
      default:
        break;
    }
    if (res) {
      handleClose();
      info.action();
    }
    handleChangeModalProps({ confirmLoading: false });
    return;
  };
  const handleClose = (): void => {
    setIsOpen(false);
    handleRemoveState();
  };

  const handleRemoveState = (): void => {
    const { draftString } = info;
    removeState([draftString]);
    setFileList([]);
  };

  const handleChangeModalProps = useCallback((props: AppModalProps) => {
    setModalProps((pre) => ({ ...pre, ...props }));
  }, []);
  return {
    form,
    modalProps,
    handleSubmit,
    handleClose,
    handleRemoveState,
    handleChangeModalProps,
    fileList,
    setFileList,
  };
};

export default usePropertyModal;

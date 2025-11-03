import { useEffect, useState } from 'react';
import { useIntl } from 'react-intl';
import { useDispatch } from 'react-redux';

import { AppModalProps } from 'components/molecules/AppModalV3';
import { onSubmitCustomerFile } from 'redux/actions/Customer';

const useImportCustomer = (
  setIsOpen: (isOpen: boolean) => void,
  handleChangeSearchParams: (values: any) => void,
) => {
  const { messages } = useIntl();
  const dispatch = useDispatch();
  const items = [
    {
      title: 'Tải file',
    },
    {
      title: 'Kiểm tra và hoàn thành',
    },
  ];
  const [fileList, setFileList] = useState<Array<any>>([]);
  const [current, setCurrent] = useState(0);
  const [errorOpen, setErrorOpen] = useState(false);
  const [fileAttachmentMessage, setFileAttachmentMessage] = useState<any>();
  const [modalProps, setModalProps] = useState<AppModalProps>({
    title: messages['common.importCustomer'] as string,
    okText: messages['common.continue'] as string,
    cancelText: messages['common.cancel'] as string,
    disabled: false,
    width: 1200,
    onClosable: () => {
      setIsOpen(false);
    },
  });

  const handleSubmit = async (): Promise<void> => {
    if (current == 1) {
      handleChangeModalProps({ confirmLoading: true });
      const res: any = await dispatch(onSubmitCustomerFile());
      setIsOpen(false);
      handleRemoveState();
      handleChangeSearchParams({
        page: 1,
      });
      setFileAttachmentMessage(res?.fileAttachmentMessage);
      if (res?.fileAttachmentMessage) {
        setTimeout(() => {
          setErrorOpen(true);
        }, 1000);
      }
      handleChangeModalProps({ confirmLoading: false });
      return;
    }
    setCurrent(current + 1);
  };

  const handleClose = (): void => {
    if (current == 0) {
      setIsOpen(false);
      handleRemoveState();
      return;
    }
    setCurrent(current - 1);
  };

  useEffect(() => {
    if (current == 0) {
      setModalProps((pre) => ({
        ...pre,
        okText: messages['common.continue'] as string,
        cancelText: messages['common.cancel'] as string,
      }));
    } else {
      setModalProps((pre) => ({
        ...pre,
        okText: messages['common.upload'] as string,
        cancelText: messages['common.back'] as string,
      }));
    }
  }, [current]);

  const handleRemoveState = (): void => {
    setCurrent(0);
    setIsOpen(false);
  };

  const handleChangeModalProps = (value: AppModalProps): void => {
    setModalProps((prev) => ({ ...prev, ...value }));
  };

  useEffect(() => {
    console.log('fileList', fileList);
    setModalProps((pre) => ({
      ...pre,
      disabled: !fileList.length,
    }));
  }, [fileList]);
  return {
    fileList,
    setFileList,
    items,
    current,
    modalProps,
    setModalProps,
    handleChangeModalProps,
    handleSubmit,
    handleClose,
    handleRemoveState,
    errorOpen,
    setErrorOpen,
    fileAttachmentMessage,
  };
};

export default useImportCustomer;

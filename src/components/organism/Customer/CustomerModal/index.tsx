import { memo } from 'react';

import { ActionType } from 'shared/constants/AppVariables';
import AppModalV3 from 'components/molecules/AppModalV3';

import useFunc from './useFunc';
import CustomerViewDetail from '../CustomerViewDetail';
import CustomerAddAndUpdate from '../CustomerAddAndUpdate';
import useViewportHeight from 'hook/useViewportHeight';

type PropsTypes = {
  info: any;
  isOpen: boolean;
  setIsOpen: (isOpen: boolean) => void;
  zIndex?: number;
};
const CustomerModal = (props: PropsTypes) => {
  const { info, isOpen, setIsOpen } = props;
  const viewPort = useViewportHeight();
  const {
    form,
    modalProps,
    handleSubmit,
    handleClose,
    handleChangeModalProps,
    fileList,
    setFileList,
  } = useFunc(info, isOpen, setIsOpen);

  const renderViewComponent = () => {
    const { type } = info;
    const componentsMap = {
      [ActionType.ADD]: (
        <CustomerAddAndUpdate
          info={info}
          form={form}
          fileList={fileList}
          setFileList={setFileList}
          handleChangeModalProps={handleChangeModalProps}
        />
      ),
      [ActionType.EDIT]: (
        <CustomerAddAndUpdate
          info={info}
          form={form}
          fileList={fileList}
          setFileList={setFileList}
          handleChangeModalProps={handleChangeModalProps}
        />
      ),
      [ActionType.VIEW]: <CustomerViewDetail record={info?.record} />,
    };
    return componentsMap[type] || <></>;
  };

  return (
    <>
      <AppModalV3
        open={isOpen}
        onOk={handleSubmit}
        onCancel={handleClose}
        onClosable={handleClose}
        styles={{
          body: {
            overflow: info?.type === ActionType.VIEW ? 'hidden' : 'auto',
            height: `${viewPort - 144}px`,
          },
        }}
        isFullScreen={true}
        {...modalProps}
      >
        {renderViewComponent()}
      </AppModalV3>
    </>
  );
};

export default memo(CustomerModal);

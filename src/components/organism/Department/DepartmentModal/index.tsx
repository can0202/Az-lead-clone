import { useState } from 'react';

import AppModal from 'components/molecules/AppModal';
import { ActionType } from 'shared/constants/AppVariables';
import AppTitleLable from 'components/atoms/AppTitleLable';
import AppModalV3 from 'components/molecules/AppModalV3';
import useResize from 'hook/useResize';
import useViewportHeight from 'hook/useViewportHeight';

import useFunc from './useFunc';
import DepartmentDetail from '../DepartmentDetail';
import DepartmentAddAndUpdate from '../DepartmentAddAndUpdate';

type PropsTypes = {
  info: any;
  isOpen: boolean;
  setIsOpen: (isOpen: boolean) => void;
  handleClose?: () => void;
  zIndex?: number;
};
const DepartmentModal = (props: PropsTypes) => {
  const { info, isOpen, setIsOpen } = props;
  const isMobile = useResize(767);
  const viewPort = useViewportHeight();
  const { record } = info;
  const {
    form,
    handleSubmit,
    modalProps,
    handleRemoveState,
    handleChangeModalProps,
  } = useFunc(info, isOpen, setIsOpen);

  const renderViewComponent = () => {
    const { type } = info;
    switch (type) {
      case ActionType.VIEW: {
        return <DepartmentDetail info={info} />;
      }
      case ActionType.EDIT: {
        return (
          <DepartmentAddAndUpdate
            info={info}
            form={form}
            handleChangeModalProps={handleChangeModalProps}
          />
        );
      }
      case ActionType.ADD: {
        return (
          <DepartmentAddAndUpdate
            info={info}
            form={form}
            handleChangeModalProps={handleChangeModalProps}
          />
        );
      }
    }
  };

  return (
    <AppModalV3
      open={isOpen}
      onOk={handleSubmit}
      styles={{
        body: {
          height: isMobile ? `${viewPort - 200}px` : 'calc(-465px + 100vh)',
        },
      }}
      width={480}
      {...modalProps}
    >
      {renderViewComponent()}
    </AppModalV3>
  );
};

export default DepartmentModal;

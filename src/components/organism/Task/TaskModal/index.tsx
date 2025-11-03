'use client';
import React, { memo } from 'react';

import { ActionType } from 'shared/constants/AppVariables';
import AppModalV3 from 'components/molecules/AppModalV3';

import useTaskModal from './useTaskModal';
import TaskAddAndUpdate from '../TaskAddAndUpdate';
import TaskViewDetail from '../TaskViewDetail';
import useViewportHeight from 'hook/useViewportHeight';

type PropsTypes = {
  info: any;
  isOpen: boolean;
  setIsOpen: (isOpen: boolean) => void;
  handleClose?: () => void;
  zIndex?: number;
};

const TaskModal = (props: PropsTypes) => {
  const { info, isOpen, setIsOpen } = props;
  const viewPort = useViewportHeight();
  const {
    form,
    modalInfo,
    setModalInfo,
    handleSubmit,
    handleClosable,
    fileAttachments,
    setFileAttachments,
    setHasAction,
    setIsError,
    handleChangeModalProps,
  } = useTaskModal(info, setIsOpen);
  const renderViewComponent = () => {
    const { type, record } = info;
    switch (type) {
      case ActionType.VIEW: {
        return (
          <TaskViewDetail
            record={record}
            setModalInfo={setModalInfo}
            setHasAction={setHasAction}
          />
        );
      }
      case ActionType.EDIT: {
        return (
          <TaskAddAndUpdate
            info={info}
            form={form}
            fileAttachments={fileAttachments}
            setFileAttachments={setFileAttachments}
            setIsError={setIsError}
            handleChangeModalProps={handleChangeModalProps}
          />
        );
      }
      case ActionType.ADD: {
        return (
          <TaskAddAndUpdate
            info={info}
            form={form}
            fileAttachments={fileAttachments}
            setFileAttachments={setFileAttachments}
            handleChangeModalProps={handleChangeModalProps}
          />
        );
      }
    }
  };
  return (
    <>
      <AppModalV3
        {...modalInfo}
        open={isOpen}
        onOk={handleSubmit}
        onCancel={handleClosable}
        onClosable={handleClosable}
        styles={{
          body: {
            overflow: 'auto',
            height: `${viewPort - 144}px`,
          },
        }}
        isFullScreen={true}
      >
        {renderViewComponent()}
      </AppModalV3>
    </>
  );
};

export default memo(TaskModal);

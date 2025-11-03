import { Col, Row } from 'antd';
import React from 'react';

import { ActionType } from 'shared/constants/AppVariables';
import AppTypo from 'components/atoms/AppTypo';
import IntlMessages from '@crema/utility/IntlMessages';
import AppModalV3 from 'components/molecules/AppModalV3';
import useResize from 'hook/useResize';
import useViewportHeight from 'hook/useViewportHeight';

import PickListAddAndUpdate from '../PickListAddAndUpdate';
import PickListDetail from '../PickListDetail';
import usePickListModal from './usePickListModal';

type PropsTypes = {
  info: any;
  isOpen: boolean;
  setIsOpen: (isOpen: boolean) => void;
  handleClose?: () => void;
  zIndex?: number;
};

const PickListModal = (props: PropsTypes) => {
  const { info, isOpen, setIsOpen } = props;
  const isMobile = useResize(767);
  const viewPort = useViewportHeight();
  const {
    form,
    modalProps,
    handleSubmit,
    handleClose,
    handleRemoveState,

    handleCheckFormData,
    dataSource,
    setDataSource,
  } = usePickListModal(info, setIsOpen);

  const renderViewComponent = () => {
    const { type } = info;
    switch (type) {
      case ActionType.VIEW: {
        return <PickListDetail record={info?.record} />;
      }
      case ActionType.EDIT: {
        return (
          <PickListAddAndUpdate
            record={info?.record}
            form={form}
            handleCheckFormData={handleCheckFormData}
            dataSource={dataSource}
            setDataSource={setDataSource}
          />
        );
      }
      case ActionType.ADD: {
        return (
          <PickListAddAndUpdate
            form={form}
            record={info?.record}
            handleCheckFormData={handleCheckFormData}
            dataSource={dataSource}
            setDataSource={setDataSource}
          />
        );
      }
      default: {
        <></>;
      }
    }
  };
  return (
    <>
      <AppModalV3
        open={isOpen}
        onCancel={handleClose}
        onOk={handleSubmit}
        onClosable={handleRemoveState}
        width={720}
        styles={{
          body: {
            height: isMobile ? `${viewPort - 200}px` : 'calc(100vh - 415px)',
            overflow: info?.type === ActionType.VIEW ? 'hidden' : 'auto',
          },
        }}
        {...modalProps}
      >
        {renderViewComponent()}
      </AppModalV3>
    </>
  );
};

export default PickListModal;

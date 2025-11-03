import React, { memo } from 'react';
import { Col, Modal, ModalProps, Row, Spin } from 'antd';
import clsx from 'clsx';

import AppButton from 'components/atoms/AppButton';

import styles from './style.module.scss';

export type ModalCustomProps = {
  openModal: boolean;
  setOpenModal: (openModal: boolean) => void;
  title?: string | React.ReactNode | any;
  description?: string | React.ReactNode;
  handleSubmit?: (e: any) => void;
  handleClose?: () => void;
  submitText?: string | React.ReactNode | any;
  closeText?: string | React.ReactNode | any;
  disabled?: boolean;
  loading?: boolean;
  contentLoading?: boolean;
  width?: number | string;
  children?: React.ReactNode | any;
  onClosable?: () => void;
  zIndex?: number;
  isFullWidth?: boolean;
  isFullScreen?: boolean;
};
const AppModal = (props: ModalCustomProps & ModalProps) => {
  const {
    openModal,
    setOpenModal,
    title,
    description,
    children,
    disabled = false,
    loading = false,
    contentLoading = false,
    width,
    onClosable,
    handleClose,
    closeText,
    handleSubmit,
    submitText,
    zIndex = 12,
    isFullWidth = false,
    isFullScreen = false,
  } = props;
  return (
    <Modal
      {...props}
      maskClosable={false}
      centered
      className={clsx({
        [styles.modal]: true,
        [styles.isFullScreen]: props?.isFullScreen,
        [styles.loading]: props?.contentLoading,
      })}
      classNames={{
        content: styles.content,
        header: styles.header,
        body: styles.body,
        footer: styles.footer,
      }}
      onCancel={() => {
        if (onClosable) {
          onClosable();
        }
        setOpenModal(false);
      }}
      open={openModal}
      width={width}
      title={title}
      destroyOnClose
      footer={
        submitText || closeText ? (
          <Row gutter={[8, 8]} justify={'end'}>
            {closeText && (
              <Col flex={'none'}>
                <AppButton type="default" ghost={true} onClick={handleClose}>
                  {closeText}
                </AppButton>
              </Col>
            )}

            {submitText && (
              <Col flex={isFullWidth ? 'auto' : 'none'}>
                <AppButton
                  fullwidth={isFullWidth}
                  loading={loading}
                  disabled={disabled || loading}
                  type="primary"
                  onClick={handleSubmit}
                >
                  {submitText}
                </AppButton>
              </Col>
            )}
          </Row>
        ) : (
          false
        )
      }
      zIndex={zIndex ?? 999}
    >
      {contentLoading ? (
        <div className="text-center">
          <Spin />
        </div>
      ) : (
        <>
          {description}
          {children}
        </>
      )}
    </Modal>
  );
};

export default memo(AppModal);

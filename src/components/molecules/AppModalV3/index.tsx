import React, { memo } from 'react';
import { Col, Modal, ModalProps, Row } from 'antd';
import clsx from 'clsx';

import AppButton from 'components/atoms/AppButton';
import AppLoader from '@crema/components/AppLoader';
import useViewportHeight from 'hook/useViewportHeight';
import useResize from 'hook/useResize';

import styles from './style.module.scss';

export type AppModalProps = {
  disabled?: boolean;
  onClosable?: () => void;
  submitFullWidth?: boolean;
  isFullScreen?: boolean;
  cancelDisabled?: boolean;
  isTabContent?: boolean;
} & ModalProps;
const AppModalV3 = (props: AppModalProps) => {
  const {
    title,
    disabled = false,
    width,
    onClosable,
    okText,
    onOk,
    cancelText,
    onCancel,
    zIndex = 12,
    confirmLoading,
    submitFullWidth = false,
    isFullScreen = false,
    cancelDisabled = false,
    children,
    isTabContent = false,
  } = props;
  const viewPort = useViewportHeight();
  const isMobile = useResize(767);
  return (
    <Modal
      centered
      className={clsx(props.className, {
        [styles.modal]: true,
        [styles.isFullScreen]: isFullScreen,
        [styles.tab_content_full]: isFullScreen && isTabContent,
      })}
      classNames={{
        content: styles.content,
        header: styles.header,
        body: styles.body,
        footer: styles.footer,
      }}
      style={{ height: isFullScreen && `${viewPort}px` }}
      // bodyStyle={{ height: isFullScreen && `${viewPort - 144}px` }}

      width={width}
      destroyOnClose
      maskClosable={false}
      styles={{ body: { height: isFullScreen && `${viewPort - 144}px` } }}
      {...props}
      title={title}
      footer={
        okText || cancelText ? (
          <Row gutter={[8, 8]} justify={'end'}>
            {cancelText && (
              <Col flex={'none'}>
                <AppButton
                  type="default"
                  // ghost={true}
                  key="cancel"
                  onClick={onCancel}
                  disabled={cancelDisabled}
                >
                  {cancelText}
                </AppButton>
              </Col>
            )}
            {okText && (
              <Col flex={submitFullWidth ? 'auto' : 'none'}>
                <AppButton
                  type="primary"
                  key="submit"
                  fullwidth={submitFullWidth}
                  loading={confirmLoading}
                  disabled={disabled || confirmLoading}
                  onClick={onOk}
                >
                  {okText}
                </AppButton>
              </Col>
            )}
          </Row>
        ) : null
      }
      zIndex={zIndex ?? 999}
      onCancel={() => {
        onClosable?.();
      }}
    >
      {confirmLoading && <AppLoader />}
      {children}
    </Modal>
  );
};

export default memo(AppModalV3);

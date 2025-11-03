import { Col, Row } from 'antd';

import AppProgress from 'components/molecules/AppProgress';
import AppModalV3 from 'components/molecules/AppModalV3';

import Step1 from './Step1';
import Step2 from './Step2';
import useImportCustomer from './useImportCustomer';
import DowloadErrorFile from './DowloadErrorFile';

type PropsTypes = {
  isOpen: boolean;
  setIsOpen: (isOpen: boolean) => void;
  submitText?: any;
  closeText?: any;
  handleClose?: () => void;
  zIndex?: number;
  handleChangeSearchParams: (values: any) => void;
};

const ImportCustomer = (props: PropsTypes) => {
  const { isOpen, setIsOpen, handleChangeSearchParams } = props;
  const {
    fileList,
    setFileList,
    items,
    current,
    modalProps,
    handleChangeModalProps,
    handleSubmit,
    handleClose,
    handleRemoveState,
    errorOpen,
    setErrorOpen,
    fileAttachmentMessage,
  } = useImportCustomer(setIsOpen, handleChangeSearchParams);

  return (
    <>
      <DowloadErrorFile
        open={errorOpen}
        setOpen={setErrorOpen}
        fileAttachmentMessage={fileAttachmentMessage}
      />
      <AppModalV3
        {...modalProps}
        open={isOpen}
        onOk={handleSubmit}
        onCancel={handleClose}
        onClosable={handleRemoveState}
        styles={{
          body: {
            height: current === 0 ? 'auto' : 'calc(100vh - 200px)',
            overflow: 'hidden',
          },
        }}
        destroyOnClose
      >
        <Row gutter={[0, 24]}>
          <Col xs={24}>
            <AppProgress current={current} items={items} />
          </Col>
          <Col xs={24}>
            {current === 0 ? (
              <Step1
                fileList={fileList}
                setFileList={setFileList}
                handleChangeModalProps={handleChangeModalProps}
              />
            ) : (
              <Step2 handleChangeModalProps={handleChangeModalProps} />
            )}
          </Col>
        </Row>
      </AppModalV3>
    </>
  );
};

export default ImportCustomer;

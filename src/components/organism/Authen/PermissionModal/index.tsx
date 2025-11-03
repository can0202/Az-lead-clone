import { Col, Row } from 'antd';

import AppModalV3 from 'components/molecules/AppModalV3';
import AppTitleLable from 'components/atoms/AppTitleLable';

import useFunc from './useFunc';
import DecentralizationOfFunctions from '../DecentralizationOfFunctions';
import styles from './style.module.scss';

type PropsTypes = {
  record: any;
  isOpen: boolean;
  setIsOpen: (isOpen: boolean) => void;
  handleClose?: () => void;
  zIndex?: number;
};
const PermissionModal = (props: PropsTypes) => {
  const { record, isOpen, setIsOpen } = props;

  const {
    modalPropsDirty,
    modalProps,
    handleSubmit,
    handleClose,

    funcCode,
    setFuncCode,

    submitData,
    setSubmitData,

    submitDataDefault,
    setSubmitDataDefault,

    handleChangeModalProps,
  } = useFunc(record, setIsOpen);
  return (
    <>
      <AppModalV3
        title={
          <AppTitleLable
            title={'common.decentralizationOfFunctions'}
            recordTitle={record?.code}
          />
        }
        open={isOpen}
        onOk={handleSubmit}
        onCancel={handleClose}
        onClosable={handleClose}
        className={styles.modal_decentralization}
        {...modalProps}
      >
        <DecentralizationOfFunctions
          record={record}
          funcCode={funcCode}
          setFuncCode={setFuncCode}
          submitData={submitData}
          setSubmitData={setSubmitData}
          submitDataDefault={submitDataDefault}
          setSubmitDataDefault={setSubmitDataDefault}
          handleChangeModalProps={handleChangeModalProps}
        />
        <AppModalV3 {...modalPropsDirty} />
      </AppModalV3>
    </>
  );
};

export default PermissionModal;

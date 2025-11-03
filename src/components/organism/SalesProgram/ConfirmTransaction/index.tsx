import { Button, Col, List, Row } from 'antd';
import { useState } from 'react';
import { useIntl } from 'react-intl';

import AppFormItem from 'components/atoms/AppFormItem';
import AppSelect from 'components/atoms/AppSelect';
import AppModal from 'components/molecules/AppModal';
import AppForm from 'components/atoms/AppForm';
import useFormMessage from '@crema/utility/hooks/useFormMessage';
import ArrowDownImg from 'assets/icon/ArrowDown.png';
import AppTypo from 'components/atoms/AppTypo';
import AppDraggerUpload from 'components/molecules/AppDraggerUpload';
import IntlMessages from '@crema/utility/IntlMessages';

import useInventoryWarehouseModal from './useConfirmTransaction';

type PropsTypes = {
  info: any;
  setInfo: (info: any) => void;
  isOpen: boolean;
  setIsOpen: (isOpen: boolean) => void;
  submitText?: any;
  closeText?: any;
  handleClose?: () => void;
  zIndex?: number;
};

const ConfirmTransaction = (props: PropsTypes) => {
  const { info, setInfo, isOpen, setIsOpen } = props;
  const [disabled, setDisabled] = useState(true);

  const {
    form,
    handleSubmit,
    handleClose,
    customerOptions,
    handleFieldsChange,
    handleCustomRequest,
    handleChangeCustomer,
    fileList,
    handleRemoveFile,
    disableDragger,
  } = useInventoryWarehouseModal(info, setInfo, setDisabled, setIsOpen);

  const {
    formatRequiredLabelId: frl,
    formatRequiredMessageId: frm,
    formatSelectRequiredMessageId: fsrm,
  } = useFormMessage();

  const { messages } = useIntl();
  return (
    <AppModal
      title={<IntlMessages id="common.confirmTransaction" />}
      openModal={isOpen}
      submitText={messages['common.agree'] as string}
      closeText={messages['common.cancel'] as string}
      setOpenModal={setIsOpen}
      handleSubmit={handleSubmit}
      handleClose={handleClose}
      onClosable={handleClose}
      width={480}
      disabled={disabled}
    >
      <p>
        Bạn có chắc chắn xác nhận đã giao dịch sản phẩm{' '}
        <strong>{`${info?.inventory?.code} - ${info?.inventory?.name}`}</strong>{' '}
        không?
      </p>
      <AppForm form={form} onFieldsChange={handleFieldsChange}>
        <Row gutter={[16, 16]}>
          <Col span={24}>
            <AppFormItem
              name={'customer'}
              label={frl('common.theCustomerHasSuccessfullyTransacted')}
            >
              <AppSelect
                options={customerOptions}
                placeholder={messages['common.chooseCustomer'] as string}
                suffixIcon={<img src={ArrowDownImg.src} alt="" />}
                onChange={handleChangeCustomer}
              />
            </AppFormItem>
          </Col>
          <Col span={24}>
            <AppFormItem
              name={'file'}
              label={messages['common.uploadConfirmFile'] as string}
            >
              <Row gutter={[4, 4]}>
                <Col xs={24}>
                  <ul style={{ paddingLeft: '20px' }}>
                    <AppTypo variant="li">
                      {messages['common.supportMultiFile'] as string}
                    </AppTypo>
                    <AppTypo variant="li">
                      {messages['common.validUploadFileSize'] as string}
                    </AppTypo>
                    <AppTypo variant="li">
                      {messages['common.validFileNum'] as string}{' '}
                    </AppTypo>
                  </ul>
                </Col>
                <Col xs={24}>
                  <AppDraggerUpload
                    multiple={false}
                    handleCustomRequest={handleCustomRequest}
                    fileList={fileList}
                    disabled={disableDragger}
                  />
                </Col>
              </Row>
            </AppFormItem>
          </Col>
        </Row>
      </AppForm>
    </AppModal>
  );
};

export default ConfirmTransaction;

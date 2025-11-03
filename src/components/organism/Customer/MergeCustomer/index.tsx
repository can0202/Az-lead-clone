import { Col, Row } from 'antd';

import AppProgress from 'components/molecules/AppProgress';
import AppModal from 'components/molecules/AppModal';

import useMergeCustomer from './useMergeCustomer';
import Step1 from './Step1';
import Step2 from './Step2';
import Step3 from './Step3';
import Step4 from './Step4';

type PropsTypes = {
  isOpen: boolean;
  setIsOpen: (isOpen: boolean) => void;
  handleChangeSearchParams: (values: any) => void;
};
const MergeCustomer = (props: PropsTypes) => {
  const { isOpen, setIsOpen, handleChangeSearchParams } = props;
  const {
    items,
    current,
    modalInfo,
    handleSubmit,
    handleClose,
    propertyCodeConditions,
    handleChangePropertyCodeConditions,
    customerCode,
    setCustomerCode,
    tblLabels,
    setTblLabels,
    tblEntries,
    setTblEntries,
    dataSource,
    setDataSource,
    selectedRows,
    setSelectedRows,
    handleRemoveState,
    handleChangeCustomerCode,
  } = useMergeCustomer(isOpen, setIsOpen, handleChangeSearchParams);
  return (
    <AppModal
      openModal={isOpen}
      setOpenModal={setIsOpen}
      handleSubmit={handleSubmit}
      handleClose={handleClose}
      width={modalInfo.width}
      title={modalInfo.title}
      submitText={modalInfo.okText}
      closeText={modalInfo.cancelText}
      styles={{
        body: {
          height: 567,
        },
      }}
      destroyOnClose
      disabled={modalInfo.disabled}
      onClosable={handleRemoveState}
    >
      <Row gutter={[16, 16]} align={'middle'} justify={'center'}>
        <Col xs={24}>
          <AppProgress current={current} items={items} />
        </Col>
        <Col xs={24}>
          <div className={current === 0 ? 'block-display' : 'none-display'}>
            <Step1
              current={current}
              propertyCodeConditions={propertyCodeConditions}
              handleChangePropertyCodeConditions={
                handleChangePropertyCodeConditions
              }
            />
          </div>
          <div className={current === 1 ? 'block-display' : 'none-display'}>
            <Step2
              current={current}
              propertyCodeConditions={propertyCodeConditions}
              customerCode={customerCode}
              handleChangeCustomerCode={handleChangeCustomerCode}
            />
          </div>
          <div className={current === 2 ? 'block-display' : 'none-display'}>
            <Step3
              current={current}
              customerCode={customerCode}
              setTblLabels={setTblLabels}
              setTblEntries={setTblEntries}
              selectedRows={selectedRows}
              setSelectedRows={setSelectedRows}
            />
          </div>
          <div className={current === 3 ? 'block-display' : 'none-display'}>
            <Step4
              current={current}
              customerCode={customerCode}
              tblLabels={tblLabels}
              tblEntries={tblEntries}
              dataSource={dataSource}
              setDataSource={setDataSource}
            />
          </div>
        </Col>
      </Row>
    </AppModal>
  );
};

export default MergeCustomer;

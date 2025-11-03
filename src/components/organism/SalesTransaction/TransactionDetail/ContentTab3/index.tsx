import { Col, Row, Skeleton } from 'antd';

import { pageSize } from 'shared/constants/AppConst';
import AppModal from 'components/molecules/AppModal';
import ConfirmTransaction from 'components/organism/SalesProgram/ConfirmTransaction';
import AppTable from 'components/atoms/AppTable';

import useTransactionDetail from './useTransactionDetail';
import TransactionDetailFilter from './transactionDetailFilter';

type PropsTypes = {
  record: any;
  keyValue: string;
  setLoading: any;
  loading: boolean;
};

const ContentTab3 = (props: PropsTypes) => {
  const { record, keyValue, setLoading, loading } = props;

  const {
    isSearchAll,
    total,
    columns,
    dataSource,
    currentPage,
    setCurrentPage,
    isOpen,
    setIsOpen,
    modalData,
    info,
    setInfo,
    isOpenConfirmTransaction,
    setIsOpenConfirmTransaction,
    handleChangeSearchParams,
  } = useTransactionDetail(record, keyValue, setLoading, loading);
  return (
    <div>
      <AppModal
        openModal={isOpen}
        setOpenModal={setIsOpen}
        title={modalData?.title}
        description={modalData?.description}
        handleSubmit={modalData.handleSubmit}
        submitText={modalData?.submitText}
        handleClose={modalData?.handleClose}
        closeText={modalData?.closeText}
        width={modalData.width}
      />
      <ConfirmTransaction
        info={info}
        setInfo={setInfo}
        isOpen={isOpenConfirmTransaction}
        setIsOpen={setIsOpenConfirmTransaction}
      />
      <Row gutter={[16, 16]} style={{ marginBottom: '16px' }}>
        <Col xs={24}>
          <TransactionDetailFilter
            handleChangeSearchParams={handleChangeSearchParams}
          />
        </Col>
      </Row>
      <AppTable
        dataSource={dataSource}
        columns={columns}
        loading={loading}
        current={currentPage}
        setCurrent={setCurrentPage}
        total={total}
        pageSize={pageSize.DEFAULT}
        // scroll={{ x: 1000, y: 250 }}
        scroll={{ x: 'max-content', y: 537 }}
        // pagination={{
        //   position: ['topRight'],
        // }}
      />
    </div>
  );
};
export default ContentTab3;

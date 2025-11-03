import { useIntl } from 'react-intl';
import { Col, Row } from 'antd';

import { pageSize } from 'shared/constants/AppConst';
import AppModal from 'components/molecules/AppModal';
import AppNotFound, { NotFoundType } from 'components/molecules/AppNotFound';
import AppTable from 'components/atoms/AppTable';

import ConfirmTransaction from '../ConfirmTransaction';
import SalesProgramDetailFilter from '../SalesProgramDetailFilter';
import useSalesProgramDetailTable from './useSalesProgramDetailTable';
type SalesProgramDetailTableProps = {
  record: any;
  isRefreshChild: boolean;
  setIsRefreshChild: (value: boolean) => void;
};
const SalesProgramDetailTable = (props: SalesProgramDetailTableProps) => {
  const { record, isRefreshChild, setIsRefreshChild } = props;
  const {
    permission,
    isSearchAll,
    total,
    columns,
    loading,
    dataSource,
    handleChangeSearchParams,
    currentPage,
    setCurrentPage,
    open,
    setOpen,
    modalData,
    info,
    setInfo,
    isOpenConfirmTransaction,
    setIsOpenConfirmTransaction,
  } = useSalesProgramDetailTable(record, isRefreshChild, setIsRefreshChild);
  const { messages } = useIntl();

  return (
    <>
      <ConfirmTransaction
        info={info}
        setInfo={setInfo}
        isOpen={isOpenConfirmTransaction}
        setIsOpen={setIsOpenConfirmTransaction}
      />
      <AppModal
        title={modalData.title}
        openModal={open}
        description={modalData?.description}
        submitText={modalData.submitText}
        closeText={modalData.closeText}
        setOpenModal={setOpen}
        handleSubmit={modalData.handleSubmit}
        handleClose={modalData.handleClose}
        width={modalData.width}
        destroyOnClose
        styles={{
          body: {
            height: modalData.height,
          },
        }}
      />
      <Row gutter={[0, 0]} style={{ width: '100%', height: '100%' }}>
        {record && (
          <Col span={24} style={{ padding: '8px' }}>
            <SalesProgramDetailFilter
              currentRecord={record}
              handleChangeSearchParams={handleChangeSearchParams}
            />
          </Col>
        )}
        <Col span={24} style={{ height: 'calc(100% - 50px)', width: '100%' }}>
          <AppTable
            style={{ marginTop: 0 }}
            loading={loading}
            total={total}
            dataSource={dataSource}
            columns={columns}
            current={currentPage}
            setCurrent={setCurrentPage}
            pageSize={pageSize.DEFAULT}
            scroll={{ x: 'max-content', y: 420 }}
            handleChangePage={handleChangeSearchParams}
            searchWithDefaultValues={isSearchAll}
            // locale={{
            //   emptyText: (
            //     <>
            //       <AppNotFound searchWithDefaultValues={isSearchAll} />
            //     </>
            //   ),
            // }}
          />
        </Col>
      </Row>
    </>
  );
};
export default SalesProgramDetailTable;

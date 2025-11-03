import { Col, Row } from 'antd';
import { memo } from 'react';

import AppTable from 'components/atoms/AppTable';
import AppModalV3 from 'components/molecules/AppModalV3';

import useChoosePropertyModal from './useChoosePropertyModal';
import ChoosePropertyFilter from '../ChoosePropertyFilter';
import styles from './style.module.scss';
import useViewportHeight from 'hook/useViewportHeight';
import useResize from 'hook/useResize';
type ChoosePropertyModalProps = {
  isOpen: boolean;
  setIsOpen: (isOpen: boolean) => void;
  handleSubmit: (currSelectedRows: Array<any>) => void;
  handleClose: () => void;
  propertySelectedRows?: Array<any>;
};
const ChoosePropertyModal = (props: ChoosePropertyModalProps) => {
  const { isOpen, setIsOpen, handleSubmit, handleClose, propertySelectedRows } =
    props;
  const viewPort = useViewportHeight();
  const isMobile = useResize(767);
  const {
    currSelectedRows,
    form,
    modalProps,

    loading,
    current,
    total,
    columns,
    dataSource,
    handleSelectChange,
    handleChangeSearchParams,
  } = useChoosePropertyModal(propertySelectedRows, isOpen);

  return (
    <>
      <AppModalV3
        open={isOpen}
        onOk={() => {
          form.resetFields();
          handleSubmit(currSelectedRows);
        }}
        onCancel={() => {
          form.resetFields();
          handleClose();
        }}
        onClosable={() => {
          form.resetFields();
          handleClose();
        }}
        width={720}
        styles={{
          body: {
            height: isMobile ? `${viewPort - 200}px` : 'calc(100vh - 380px)',
            overflow: 'hidden',
          },
        }}
        {...modalProps}
        destroyOnClose
      >
        <Row gutter={[0, 16]}>
          <Col xs={24}>
            <ChoosePropertyFilter
              form={form}
              handleChangeSearchParams={handleChangeSearchParams}
            />
          </Col>
          <Col xs={24}>
            <AppTable
              current={current}
              loading={loading}
              total={total}
              columns={columns}
              dataSource={dataSource}
              defaultSelectedRows={currSelectedRows}
              handleSelectChange={handleSelectChange}
              selectedRowKeys={currSelectedRows?.map((p) => p?.code)}
              selectionType="checkbox"
              isFullScreen={false}
              handleChangePage={handleChangeSearchParams}
              scroll={{
                x: 1000,
                y: isMobile ? `${viewPort - 472}px` : 'calc(100vh - 580px)',
              }}
              className={styles.choose_property_modal}
            />
          </Col>
        </Row>
      </AppModalV3>
    </>
  );
};

export default memo(ChoosePropertyModal);

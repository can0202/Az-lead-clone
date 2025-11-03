import { useIntl } from 'react-intl';
import { Col, Row } from 'antd';
import SearchOutlined from '@ant-design/icons/SearchOutlined';

import AppForm from 'components/atoms/AppForm';
import AppFormItem from 'components/atoms/AppFormItem';
import AppSearch from 'components/atoms/AppSearch';
import AppTable from 'components/atoms/AppTable';
import AppButton from 'components/atoms/AppButton';
import AppModalV3 from 'components/molecules/AppModalV3';
import useViewportHeight from 'hook/useViewportHeight';
import useResize from 'hook/useResize';

import styles from './style.module.scss';
import useInterestedCustomersModal from './useInterestedCustomersModal';

export enum ChooseInventoryType {
  CHOOSE_INVENTORY = 'CHOOSE_INVENTORY',
  ADD_INVETORY_INTEREST = 'ADD_INVETORY_INTEREST',
}
type PropsTypes = {
  info: {
    action: () => void;
    record: any;
    type: ChooseInventoryType | undefined;
  };
  isOpen: boolean;
  setIsOpen: (isOpen: boolean) => void;
  handleClose?: () => void;
  zIndex?: number;
};

const InterestedCustomersModal = (props: PropsTypes) => {
  const { info, isOpen, setIsOpen } = props;
  const { messages } = useIntl();
  const viewPort = useViewportHeight();
  const isMobile = useResize(767);
  const {
    modalProps,
    current,
    setCurrent,
    searchForm,
    total,
    loading,
    columns,
    dataSource,
    interestedCustomerLoading,

    selectedRows,
    selectedRowKeys,
    handleSelectChange,
    handleChangeSearchParams,

    handleSubmit,
    handleClose,
    handleSearch,
    searchWithDefaultValues,
  } = useInterestedCustomersModal(info, setIsOpen);
  return (
    <AppModalV3
      {...modalProps}
      title={messages['common.addInterestedCustomer'] as string}
      open={isOpen}
      okText={messages['common.save'] as string}
      cancelText={messages['common.cancel'] as string}
      onOk={handleSubmit}
      onCancel={handleClose}
      onClosable={handleClose}
      width={1200}
      isFullScreen={true}
      styles={{
        body: {
          // height: `${viewPort - 321}px`, //'calc(-284px + 100vh)',
          overflow: 'hidden',
        },
      }}
    >
      <AppForm form={searchForm} style={{ height: 'calc(100% - 60px)' }}>
        <Row gutter={[0, 16]}>
          <Col xs={24}>
            <Row
              gutter={[16, 0]}
              style={{ display: 'grid', gridTemplateColumns: '8fr 1fr' }}
            >
              <Col>
                <AppFormItem name="searchText">
                  <AppSearch
                    placeholder={
                      messages['common.customerSearchHint'] as string
                    }
                    addonAfter={<SearchOutlined style={{ fontSize: 20 }} />}
                  />
                </AppFormItem>
              </Col>
              <Col>
                <AppButton type="primary" onClick={handleSearch}>
                  Tìm kiếm
                </AppButton>
              </Col>
            </Row>
          </Col>
          <Col xs={24} style={{ height: '100%' }} />
        </Row>
        <AppTable
          current={current}
          setCurrent={setCurrent}
          total={total}
          loading={loading || interestedCustomerLoading}
          columns={columns}
          dataSource={dataSource}
          selectedRowKeys={selectedRowKeys}
          defaultSelectedRows={selectedRows}
          handleSelectChange={handleSelectChange}
          handleChangePage={handleChangeSearchParams}
          selectionType="checkbox"
          isFullScreen={false}
          scroll={{
            x: 1000,
            // y: isMobile ? `${viewPort - 388}px` : 'calc(100vh - 520px)',
            y: !isMobile
              ? `${viewPort - 333}px`
              : Number(total) <= 20
                ? `${viewPort - 338}px`
                : `${viewPort - 455}px`,
          }}
          className={styles.interested_customers_modal}
          searchWithDefaultValues={searchWithDefaultValues}
        />
      </AppForm>
    </AppModalV3>
  );
};

export default InterestedCustomersModal;

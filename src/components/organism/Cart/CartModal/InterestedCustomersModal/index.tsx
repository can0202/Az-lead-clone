import { useState } from 'react';
import { useIntl } from 'react-intl';
import { Col, Row } from 'antd';
import SearchOutlined from '@ant-design/icons/SearchOutlined';

import AppForm from 'components/atoms/AppForm';
import AppFormItem from 'components/atoms/AppFormItem';
import AppSearch from 'components/atoms/AppSearch';
import AppTable from 'components/atoms/AppTable';
import AppModal from 'components/molecules/AppModal';
import AppNotFound from 'components/molecules/AppNotFound';
import AppButton from 'components/atoms/AppButton';
import AppModalV3 from 'components/molecules/AppModalV3';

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
  const [disabled, setDisabled] = useState(true);
  const { messages } = useIntl();
  const {
    modalProps,
    current,
    setCurrent,
    searchForm,
    total,
    loading,
    columns,
    dataSource,
    selectedRowKeys,
    handleSelectChange,
    handleChangeSearchParams,

    handleSubmit,
    handleClose,
    handleSearch,
    searchWithDefaultValues,
  } = useInterestedCustomersModal(info, setDisabled, setIsOpen);
  return (
    <AppModalV3
      title={messages['common.addInterestedCustomer'] as string}
      open={isOpen}
      okText={messages['common.add'] as string}
      cancelText={messages['common.cancel'] as string}
      onOk={handleSubmit}
      onCancel={handleClose}
      onClosable={handleClose}
      width={1200}
      disabled={disabled}
      styles={{
        body: {
          height: 'calc(-284px + 100vh)',
        },
      }}
      {...modalProps}
    >
      <AppForm form={searchForm}>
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
          <Col xs={24}>
            <AppTable
              current={current}
              setCurrent={setCurrent}
              total={total}
              loading={loading}
              columns={columns}
              dataSource={dataSource}
              selectedRowKeys={selectedRowKeys}
              handleSelectChange={handleSelectChange}
              handleChangePage={handleChangeSearchParams}
              selectionType="checkbox"
              isFullScreen={false}
              scroll={{ x: 1000, y: 'calc(100vh - 482px)' }}
              searchWithDefaultValues={searchWithDefaultValues}
            />
          </Col>
        </Row>
      </AppForm>
    </AppModalV3>
  );
};

export default InterestedCustomersModal;

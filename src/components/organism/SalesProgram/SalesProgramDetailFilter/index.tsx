import { Col, Row } from 'antd';
import { useIntl } from 'react-intl';

import AppFormItem from 'components/atoms/AppFormItem';
import AppSearch from 'components/atoms/AppSearch';
import AppForm from 'components/atoms/AppForm';
import AppPopConfirm from 'components/atoms/AppPopConfirm';
import IntlMessages from '@crema/utility/IntlMessages';
import AppSelectAll from 'components/atoms/AppSelectAll';
import labelImg from 'assets/icon/documents_label.png';
import { onSearchInventoryWarehouse } from 'redux/actions/InventoryWarehouse';
import AppSelectLoadMore from 'components/atoms/AppSelectLoadMore';

import useSalesProgramDetailFilter from './useSalesProgramDetailFilter';

type SalesProgramDetailFilterProps = {
  currentRecord: any;
  handleChangeSearchParams: (params: any) => void;
};

const SalesProgramDetailFilter = (props: SalesProgramDetailFilterProps) => {
  const { currentRecord, handleChangeSearchParams } = props;
  const { messages } = useIntl();
  const {
    form,
    searchParams,
    statusOptions,
    wareHouseSearchParams,
    setWareHouseSearchParams,
    handleSearch,
    openPop,
    setOpenPop,
  } = useSalesProgramDetailFilter(currentRecord, handleChangeSearchParams);

  return (
    <Row gutter={[16, 16]} align={'middle'} justify={'space-between'}>
      {currentRecord && Object?.keys(currentRecord)?.length > 0 && (
        <Col flex={'88px'}>
          <div className="modal_label_title">
            <img src={labelImg.src} alt="" />
            <label>{currentRecord?.code}</label>
          </div>
        </Col>
      )}
      <Col flex={'none'}>
        <AppPopConfirm
          destroyTooltipOnHide
          openPop={openPop}
          setOpenPop={setOpenPop}
          placement="bottomRight"
          title={<IntlMessages id="common.filter" />}
          description={
            <>
              <AppForm form={form}>
                <Row gutter={[10, 10]}>
                  <Col xs={24}>
                    <AppFormItem name="searchText">
                      <AppSearch
                        onSearch={(e) => handleSearch(e)}
                        placeholder={
                          messages['common.inventoriesSearchHint'] as string
                        }
                      />
                    </AppFormItem>
                  </Col>
                  <Col xs={24}>
                    <AppFormItem
                      name="inventoryWarehouseCode"
                      label={messages['common.warehouse'] as string}
                    >
                      <AppSelectLoadMore
                        searchParams={wareHouseSearchParams}
                        onGetOptions={onSearchInventoryWarehouse}
                        placeholder={
                          messages['common.inventoryWarehouseHint'] as string
                        }
                      />
                    </AppFormItem>
                  </Col>
                  <Col xs={24}>
                    <AppFormItem
                      name="status"
                      label={messages['common.status'] as string}
                    >
                      <AppSelectAll
                        form={form}
                        initialValues={searchParams?.status}
                        fieldName="status"
                        mode="multiple"
                        maxTagCount={'responsive'}
                        options={statusOptions}
                        placeholder={messages['common.statusHint'] as string}
                      />
                    </AppFormItem>
                  </Col>
                </Row>
              </AppForm>
            </>
          }
          icon={''}
          okText={'Áp dụng'}
          okButtonProps={{
            style: {
              padding: '6px 16px',
              height: '36px',
              minWidth: '100px',
              borderRadius: '8px',
              fontWeight: '500',
              backgroundColor: '#D1132A',
              color: '#ffffff',
              display: 'inline-flex',
              alignItems: 'center',
              justifyContent: 'center',
            },
          }}
          cancelButtonProps={{
            style: {
              padding: '6px 16px',
              height: '36px',
              minWidth: '100px',
              borderRadius: '8px',
              fontWeight: '500',
              borderColor: '#D1132A',
              color: '#D1132A',
              display: 'inline-flex',
              alignItems: 'center',
              justifyContent: 'center',
            },
          }}
          cancelText="Đặt lại"
          onConfirm={(e) => {
            handleSearch(e);
            setOpenPop(false);
          }}
          onCancel={(e) => {
            form.resetFields();
          }}
        />
      </Col>
    </Row>
  );
};
export default SalesProgramDetailFilter;

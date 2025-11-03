import { Col, Row } from 'antd';
import { useIntl } from 'react-intl';

import AppForm from 'components/atoms/AppForm';
import AppSearch from 'components/atoms/AppSearch';
import AppFormItem from 'components/atoms/AppFormItem';
import SearchImg from 'assets/icon/search.png';
import AppButton from 'components/atoms/AppButton';
import AppSelectLoadMore from 'components/atoms/AppSelectLoadMore';
import { onSearchInventoryWarehouse } from 'redux/actions/InventoryWarehouse';
import useResize from 'hook/useResize';

import styles from './style.module.scss';
import useChooseInventoryFilter from './useChooseInventoryFilter';

type ChooseInventoryFilterProps = {
  handleChangeSearchParams: (params: any) => void;
};
const ChooseInventoryFilter = (props: ChooseInventoryFilterProps) => {
  const { messages } = useIntl();
  const { handleChangeSearchParams } = props;
  const isMobile = useResize(767);
  const {
    form,
    handleSearch,
    warehouseSearchParams,
    setWarehouseSearchParams,
  } = useChooseInventoryFilter(handleChangeSearchParams);
  return (
    <div>
      <AppForm form={form}>
        <Row gutter={[16, 16]}>
          <Col flex={'auto'}>
            <Row gutter={[16, 0]}>
              <Col xs={12} className={styles.input_search}>
                <AppFormItem name={'searchText'}>
                  <AppSearch
                    placeholder={
                      messages['common.searchRealEstateHint'] as string
                    }
                    suffix={<img src={SearchImg.src} alt="Search Icon" />}
                    maxLength={255}
                  />
                </AppFormItem>
              </Col>
              <Col xs={12}>
                <AppFormItem name={'inventoryWarehouseCode'}>
                  <AppSelectLoadMore
                    allowClear
                    onGetOptions={onSearchInventoryWarehouse}
                    searchParams={warehouseSearchParams}
                    placeholder={
                      messages['common.inventoryWarehouseHint'] as string
                    }
                    mode="multiple"
                  />
                </AppFormItem>
              </Col>
            </Row>
          </Col>
          <Col xs={24} md={{ flex: 'none' }}>
            <AppButton
              type="primary"
              onClick={handleSearch}
              style={{ width: isMobile ? '100%' : 'auto' }}
            >
              Tìm kiếm
            </AppButton>
          </Col>
        </Row>
      </AppForm>
    </div>
  );
};

export default ChooseInventoryFilter;

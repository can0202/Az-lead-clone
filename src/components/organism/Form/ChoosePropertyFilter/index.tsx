import { Col, Divider, Row } from 'antd';
import { FormInstance } from 'antd/lib';
import { useIntl } from 'react-intl';

import AppSearch from 'components/atoms/AppSearch';
import AppFormItem from 'components/atoms/AppFormItem';
import AppButton from 'components/atoms/AppButton';
import AppForm from 'components/atoms/AppForm';
import AppSelectAll from 'components/atoms/AppSelectAll';

import useChooseInventoryFilter from './useChoosePropertyFilter';

type ChoosePropertyFilterProps = {
  form: FormInstance;
  handleChangeSearchParams: (params: any) => void;
};
const ChoosePropertyFilter = (props: ChoosePropertyFilterProps) => {
  const { form, handleChangeSearchParams } = props;
  const { messages } = useIntl();
  const { dataTypeOptions, handleSearch, handleSearchInput } =
    useChooseInventoryFilter(form, handleChangeSearchParams);
  return (
    <div>
      <AppForm form={form}>
        <Row gutter={[8, 8]}>
          <Col xs={24} md={{ flex: 'auto' }}>
            <Row gutter={[8, 8]}>
              <Col xs={12}>
                <AppFormItem name={'searchText'}>
                  <AppSearch
                    onSearch={handleSearchInput}
                    placeholder={
                      messages['common.propertySearchHint'] as string
                    }
                  />
                </AppFormItem>
              </Col>
              <Col xs={12}>
                <AppFormItem name={'dataTypeCode'}>
                  <AppSelectAll
                    form={form}
                    placeholder={messages['common.dataType'] as string}
                    options={dataTypeOptions}
                    fieldName="dataTypeCode"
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
              style={{ width: '100%' }}
            >
              Tìm kiếm
            </AppButton>
          </Col>
        </Row>
      </AppForm>
    </div>
  );
};

export default ChoosePropertyFilter;

import { memo } from 'react';
import { Col, FormInstance, message } from 'antd';
import { useIntl } from 'react-intl';

import AppSelect from 'components/atoms/AppSelect';
import AppInput from 'components/atoms/AppInput';
import AppFormItem from 'components/atoms/AppFormItem';

import useAddressForm from './useAddressForm';

const AddressForm = ({
  form,
  dataSource,
  xs,
  md,
  xl,
  showStreet = false,
}: {
  form: FormInstance;
  dataSource?: any;
  xs?: any;
  md?: any;
  xl?: any;
  showStreet: boolean;
}) => {
  const { messages } = useIntl();
  const { disabled, options, handleChangeProvince, handleChangeDistrict } =
    useAddressForm({ form, dataSource, xs, md, xl });

  return (
    <>
      <Col xs={xs} md={md} xl={xl}>
        <AppFormItem
          name={'province'}
          label={'Tỉnh/Thành phố'}
          // rules={[{required: true, message: 'Tỉnh/Thành phố bắt buộc nhập'}]}
        >
          <AppSelect
            options={options?.province || []}
            onChange={(e, option) => handleChangeProvince(e, option)}
            placeholder="Chọn Tỉnh/Thành phố"
          />
        </AppFormItem>
      </Col>
      <Col xs={xs} md={md} xl={xl}>
        <AppFormItem name={'district'} label={'Quận/huyện'}>
          <AppSelect
            options={options.district || []}
            onChange={(e, option) => handleChangeDistrict(e, option)}
            placeholder="Chọn Quận/huyện"
            disabled={disabled?.district}
          />
        </AppFormItem>
      </Col>
      <Col xs={xs} md={md} xl={xl}>
        <AppFormItem name={'wards'} label={'Phường/xã'}>
          <AppSelect
            options={options.wards || []}
            placeholder="Chọn Phường/xã"
            disabled={disabled?.wards}
          />
        </AppFormItem>
      </Col>
      {showStreet && (
        <Col xs={xs} md={md} xl={xl}>
          <AppFormItem
            name={'street'}
            label={messages['common.streetFull'] as string}
          >
            <AppInput
              type="text"
              placeholder={messages['common.streetFullHint'] as string}
              maxLength={255}
            />
          </AppFormItem>
        </Col>
      )}
    </>
  );
};
export default memo(AddressForm);

import React from 'react';
import { Col, Row } from 'antd';
import { FormInstance } from 'antd/lib';
import { useIntl } from 'react-intl';

import AppFormItem from 'components/atoms/AppFormItem';
import AppCheckbox from 'components/atoms/AppCheckbox';
import { onSearchEmployeesDetail } from 'redux/actions/Employees';
import AppSelectLoadMore from 'components/atoms/AppSelectLoadMore';
import { CustomerPermission } from 'shared/constants/AppPermission';
import { ActionType } from 'shared/constants/AppVariables';
import OptionEmployeeRender from 'components/molecules/OptionEmployeeRender';
import AvatarGroupDisplay from 'components/molecules/AvatarGroupDisplay';

import useCustomerCare from './useCustomerCare';

type PropsTypes = {
  permission: Array<string>;
  info: any;
  form: FormInstance;
  customerDetails: any;
  handleSetFormData: (dataItems: Array<{ key: string; value: any }>) => void;
};
const CustomerCare = (props: PropsTypes) => {
  const { permission, info, form, customerDetails, handleSetFormData } = props;
  const editable = permission?.includes(
    CustomerPermission.UPDATE_SPECIAL_EMPLOYEE,
  );
  const { messages } = useIntl();
  const {
    checked,
    handleChangeCheckbox,
    handleChangeStaffInCharges,
    staffInChargesSearchParams,
    setStaffInChargesSearchParams,
    specialStaffInChargesOptions,
    staffInChargesExtraSearchParams,
    setStaffInChargesExtraSearchParams,
    initStaffInCharges,
    initStaffInChargesExtra,
  } = useCustomerCare(info, form, customerDetails, handleSetFormData);

  const specialStaffInCharges: Array<any> =
    customerDetails?.specialStaffInCharges || [];

  return (
    <Row gutter={[16, 16]} align={'middle'}>
      <Col xs={24}>
        <Row gutter={[16, 16]}>
          <Col xs={24}>
            <AppFormItem
              required
              name="staffInCharges"
              label={messages['common.staffInCharge'] as string}
            >
              <AppSelectLoadMore
                defaultValue={initStaffInCharges}
                onGetOptions={onSearchEmployeesDetail}
                searchParams={staffInChargesSearchParams}
                onChange={handleChangeStaffInCharges}
                mode="multiple"
                disabled={
                  (info?.type == ActionType.EDIT &&
                    !permission?.includes(CustomerPermission.ATTACH_STAFF)) ||
                  (!permission?.includes(
                    CustomerPermission.UPDATE_SPECIAL_EMPLOYEE,
                  ) &&
                    specialStaffInCharges.length > 0)
                }
                placeholder={messages['common.staffInChargeHint'] as string}
                optionRender={(option) => {
                  return <OptionEmployeeRender option={option} />;
                }}
              />
            </AppFormItem>
          </Col>
          <Col xs={24}>
            <AppFormItem name="checkbox" valuePropName="checked">
              <AppCheckbox disabled={!editable} onChange={handleChangeCheckbox}>
                Giới hạn truy cập thông tin khách hàng
              </AppCheckbox>
            </AppFormItem>
          </Col>
          <Col xs={24}>
            <Row
              gutter={[0, 8]}
              style={{
                display: checked ? 'flex' : 'none',
                border: '1px dashed #BDBDBD',
                borderRadius: '12px',
                padding: '16px',
              }}
            >
              <Col xs={24}>
                <AppFormItem
                  name="specialStaffInCharges"
                  label={
                    messages[
                      'common.limitWhoCanAccessCustomerInformation'
                    ] as string
                  }
                >
                  <AvatarGroupDisplay
                    items={specialStaffInChargesOptions}
                    maxCount={10}
                    justify="start"
                  />
                </AppFormItem>
              </Col>
              <Col xs={24}>
                <AppFormItem
                  name="specialStaffInChargesExtra"
                  label={
                    messages['common.specialStaffInChargesExtra'] as string
                  }
                >
                  <AppSelectLoadMore
                    disabled={!editable}
                    defaultValue={initStaffInChargesExtra}
                    onGetOptions={onSearchEmployeesDetail}
                    searchParams={staffInChargesExtraSearchParams}
                    mode="multiple"
                    placeholder={
                      messages[
                        'common.specialStaffInChargesExtraHint'
                      ] as string
                    }
                    optionRender={(option) => (
                      <OptionEmployeeRender option={option} />
                    )}
                  />
                </AppFormItem>
              </Col>
            </Row>
          </Col>
        </Row>
      </Col>
    </Row>
  );
};

export default CustomerCare;

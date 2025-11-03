import { Col, Row } from 'antd';
import { useIntl } from 'react-intl';
import { FormInstance } from 'antd/lib';

import AppFormItem from 'components/atoms/AppFormItem';
import AppForm from 'components/atoms/AppForm';
import { onSearchEmployeesDetail } from 'redux/actions/Employees';
import AppSelectLoadMore from 'components/atoms/AppSelectLoadMore';
import AppText from 'components/atoms/AppText';
import { AppModalProps } from 'components/molecules/AppModalV3';
import OptionEmployeeRender from 'components/molecules/OptionEmployeeRender';

import useAssignStaffInCharge from './useFunc';
type AssignTagsProps = {
  form: FormInstance;
  staffInCharges?: Array<any>;
  handleChangeModalProps: (data: AppModalProps) => void;
};
const AssignStaffInCharge = (props: AssignTagsProps) => {
  const { form, staffInCharges = [], handleChangeModalProps } = props;
  const { initEmployees, employeeSearchParams, handleFieldsChange } =
    useAssignStaffInCharge(form, staffInCharges, handleChangeModalProps);
  const { messages } = useIntl();
  return (
    <Row gutter={[0, 24]}>
      <Col xs={24}>
        <AppText>Vui lòng chọn nhân viên phụ trách cho khách hàng:</AppText>
      </Col>
      <Col xs={24}>
        <AppForm
          form={form}
          onFieldsChange={handleFieldsChange}
          preserve={false}
        >
          <AppFormItem
            name="employees"
            label={messages['common.staffInCharge'] as string}
          >
            <AppSelectLoadMore
              allowClear
              mode="multiple"
              defaultValue={initEmployees}
              searchParams={employeeSearchParams}
              onGetOptions={onSearchEmployeesDetail}
              placeholder={messages['common.staffInChargeHint'] as string}
              optionRender={(option) => (
                <OptionEmployeeRender option={option} />
              )}
            />
          </AppFormItem>
        </AppForm>
      </Col>
    </Row>
  );
};
export default AssignStaffInCharge;

import { Col, Row } from 'antd';
import { useIntl } from 'react-intl';
import { FormInstance } from 'antd/lib';

import AppFormItem from 'components/atoms/AppFormItem';
import AppForm from 'components/atoms/AppForm';
import AppSelectLoadMore from 'components/atoms/AppSelectLoadMore';
import { onSearchEmployeesDetail } from 'redux/actions/Employees';
import OptionEmployeeRender from 'components/molecules/OptionEmployeeRender';
import AppText from 'components/atoms/AppText';

import useAssignStaffInCharge from './useFunc';
type AssignTagsProps = {
  form: FormInstance;
  record: any;
};
const AssignStaffInCharge = (props: AssignTagsProps) => {
  const { form, record } = props;
  const { initEmployees, employeeSearchParams } = useAssignStaffInCharge(
    form,
    record,
  );
  const { messages } = useIntl();
  return (
    <Row gutter={[16, 16]}>
      <Col xs={24}>
        <AppText>Vui lòng chọn người thực hiện công việc:</AppText>
      </Col>
      <Col xs={24}>
        <AppForm form={form} preserve={false}>
          <AppFormItem
            name="employees"
            label={messages['common.assignees'] as string}
          >
            <AppSelectLoadMore
              allowClear
              mode="multiple"
              searchParams={employeeSearchParams}
              onGetOptions={onSearchEmployeesDetail}
              placeholder={messages['common.assigneesHint'] as string}
              defaultValue={initEmployees}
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

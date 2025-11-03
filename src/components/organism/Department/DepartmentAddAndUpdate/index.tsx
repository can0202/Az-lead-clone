import { Col, Row } from 'antd';
import { FormInstance } from 'antd/lib';
import { useIntl } from 'react-intl';

import AppFormItem from 'components/atoms/AppFormItem';
import AppInput from 'components/atoms/AppInput';
import AppForm from 'components/atoms/AppForm';
import useFormMessage from '@crema/utility/hooks/useFormMessage';
import { onGetEmployees } from 'redux/actions/Employees';
import { onGetRoles } from 'redux/actions/Roles';
import AppTextArea from 'components/atoms/AppTextArea';
import AppSelectLoadMore from 'components/atoms/AppSelectLoadMore';
import { AppModalProps } from 'components/molecules/AppModalV3';
import OptionRender from 'components/molecules/OptionRender';
import AppLoader from '@crema/components/AppLoader';
import { onGetPositions } from 'redux/actions/Position';

import useDepartmentAddAndUpdate from './useDepartmentAddAndUpdate';

type PropsTypes = {
  info: any;
  form: FormInstance;
  handleChangeModalProps(props: AppModalProps): void;
};

const DepartmentAddAndUpdate = (props: PropsTypes) => {
  const { info, form, handleChangeModalProps } = props;
  const {
    formatRequiredLabelId: frl,
    formatRequiredMessageId: frm,
    formatSelectRequiredMessageId: fsrm,
  } = useFormMessage();
  const { messages } = useIntl();

  const {
    handleFieldsChange,
    initEmployee,
    employeeSearchParams,
    initPosition,
    positionSearchParams,
    positionDisabled,
    handleChangeEmployee,
    loading,
  } = useDepartmentAddAndUpdate(info, form, handleChangeModalProps);

  if (loading) return <AppLoader />;

  return (
    <AppForm form={form} onFieldsChange={handleFieldsChange} preserve={false}>
      <Row gutter={[0, 24]}>
        <Col xs={24}>
          <AppFormItem
            name="name"
            required={true}
            rules={[
              {
                required: true,
                message: frm('common.departmentName'),
              },
              // {
              //   validator: (_, v) => Validators.MinLength(v, 2),
              //   message: `Tên phòng ban tối thiểu ${2} ký tự`,
              // },
            ]}
            label={frl('common.departmentName')}
          >
            <AppInput
              type="text"
              placeholder={messages['common.departmentNameHint'] as string}
              maxLength={255}
            />
          </AppFormItem>
        </Col>
        <Col xs={24}>
          <AppFormItem
            name="employee"
            required={true}
            label={messages['common.managementPersonnel'] as string}
          >
            <AppSelectLoadMore
              defaultValue={initEmployee}
              onGetOptions={onGetEmployees}
              searchParams={employeeSearchParams}
              placeholder={messages['common.managementPersonnelHint'] as string}
              onChange={handleChangeEmployee}
              optionRender={(option) => <OptionRender option={option} />}
            />
          </AppFormItem>
        </Col>
        <Col xs={24}>
          <AppFormItem
            name="position"
            required={true}
            label={messages['common.position'] as string}
          >
            <AppSelectLoadMore
              disabled={positionDisabled}
              defaultValue={initPosition}
              onGetOptions={onGetPositions}
              searchParams={positionSearchParams}
              placeholder={messages['common.positionHint'] as string}
            />
          </AppFormItem>
        </Col>
        <Col xs={24}>
          <AppFormItem
            name="description"
            label={messages['common.description'] as string}
          >
            <AppTextArea
              rows={5}
              placeholder={messages['common.descriptionHint'] as string}
            />
          </AppFormItem>
        </Col>
      </Row>
    </AppForm>
  );
};
export default DepartmentAddAndUpdate;

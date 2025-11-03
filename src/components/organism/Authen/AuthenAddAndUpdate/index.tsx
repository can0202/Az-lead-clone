import { Col, Row } from 'antd';
import { FormInstance } from 'antd/lib';
import { useIntl } from 'react-intl';

import IntlMessages from '@crema/utility/IntlMessages';
import useFormMessage from '@crema/utility/hooks/useFormMessage';
import AppForm from 'components/atoms/AppForm';
import AppFormItem from 'components/atoms/AppFormItem';
import AppInput from 'components/atoms/AppInput';
import AppTextArea from 'components/atoms/AppTextArea';
import AppTypo from 'components/atoms/AppTypo';

type PropsTypes = {
  form: FormInstance;
  handleFieldsChange: () => void;
};
const AuthenAddAndUpdate = (props: PropsTypes) => {
  const { messages } = useIntl();
  const {
    formatRequiredLabelId: frl,
    formatRequiredMessageId: frm,
    formatSelectRequiredMessageId: fsrm,
  } = useFormMessage();
  const { form, handleFieldsChange } = props;
  return (
    <AppForm form={form} onFieldsChange={handleFieldsChange} preserve={false}>
      <Row gutter={[0, 24]}>
        <Col xs={24}>
          <AppFormItem
            name="name"
            label={frl('common.roleName')}
            rules={[{ required: true, message: frm('common.roleName') }]}
          >
            <AppInput
              type="text"
              placeholder={messages['common.roleNameHint'] as string}
              maxLength={255}
            />
          </AppFormItem>
        </Col>
        <Col xs={24}>
          <AppFormItem
            name="description"
            label={<IntlMessages id="common.description" />}
          >
            <AppTextArea
              rows={6}
              placeholder={messages['common.descriptionHint'] as string}
            />
          </AppFormItem>
        </Col>
      </Row>
    </AppForm>
  );
};

export default AuthenAddAndUpdate;

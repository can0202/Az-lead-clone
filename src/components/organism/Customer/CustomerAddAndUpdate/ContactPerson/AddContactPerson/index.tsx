import { Col, Row } from 'antd';
import { FormInstance } from 'antd/lib';
import { debounce } from 'lodash';
import { useEffect } from 'react';
import { useIntl } from 'react-intl';

import AppForm from 'components/atoms/AppForm';
import AppFormItem from 'components/atoms/AppFormItem';
import AppInput from 'components/atoms/AppInput';
import useFormMessage from '@crema/utility/hooks/useFormMessage';
import Validators from 'shared/validators';
import { checkValidateForm } from 'utils/FormUtils';

type PropsTypes = {
  form: FormInstance;
  setModalInfo: any;
  record?: any;
};
const AddContactPerson = (props: PropsTypes) => {
  const { form, setModalInfo, record } = props;
  const { messages } = useIntl();
  const {
    formatRequiredLabelId: frl,
    formatRequiredMessageId: frm,
    formatSelectRequiredMessageId: fsrm,
  } = useFormMessage();
  const handleFieldsChange = debounce(() => {
    const optionalFields = ['key', 'email', 'address', 'relation'];
    const isValid = checkValidateForm(form, optionalFields);
    setModalInfo((pre) => {
      return { ...pre, disabled: !isValid };
    });
  }, 250);

  useEffect(() => {
    form.setFieldsValue(record);
  }, [record]);
  return (
    <AppForm form={form} onFieldsChange={handleFieldsChange}>
      <Row gutter={[12, 12]}>
        <AppFormItem hidden name="key">
          <AppInput allowClear type="text" />
        </AppFormItem>
        <Col xs={12}>
          <AppFormItem
            name="name"
            label={frl('common.fullName')}
            rules={[{ required: true, message: frm('common.fullName') }]}
          >
            <AppInput
              allowClear
              maxLength={255}
              type="text"
              placeholder={messages['common.fullNameHint'] as string}
            />
          </AppFormItem>
        </Col>
        <Col xs={12}>
          <AppFormItem
            name="phone"
            label={frl('common.phone')}
            rules={[
              { required: true, message: frm('common.phone') },
              {
                validator: (_, v) => Validators.PhoneNumber(v),
                message: messages['validator.phone'] as string,
              },
            ]}
          >
            <AppInput
              allowClear
              type="text"
              placeholder={messages['common.phoneHint'] as string}
              maxLength={15}
            />
          </AppFormItem>
        </Col>
        <Col xs={12}>
          <AppFormItem
            name="email"
            label={messages['common.email'] as string}
            rules={[
              {
                validator: (_, v) => {
                  if (v) return Validators.Email(v);
                },
                message: messages['validator.email'] as string,
              },
            ]}
          >
            <AppInput
              allowClear
              type="text"
              placeholder={messages['common.emailHint'] as string}
              maxLength={100}
            />
          </AppFormItem>
        </Col>
        <Col xs={12}>
          <AppFormItem
            name="address"
            label={messages['common.address'] as string}
          >
            <AppInput
              allowClear
              type="text"
              placeholder={messages['common.addressHint'] as string}
              maxLength={100}
            />
          </AppFormItem>
        </Col>
        <Col xs={12}>
          <AppFormItem
            name="relation"
            label={messages['common.relationship'] as string}
          >
            <AppInput
              allowClear
              type="text"
              placeholder={messages['common.relationshipHint'] as string}
              maxLength={100}
            />
          </AppFormItem>
        </Col>
      </Row>
    </AppForm>
  );
};

export default AddContactPerson;

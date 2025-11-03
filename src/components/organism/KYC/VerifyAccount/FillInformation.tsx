import { Col, Row } from 'antd';
import { useIntl } from 'react-intl';
import dayjs, { Dayjs } from 'dayjs';
import { useSelector } from 'react-redux';
import { AppState } from '@auth0/auth0-react';
import { useEffect } from 'react';
import { FormInstance } from 'antd/lib';

import useFormMessage from '@crema/utility/hooks/useFormMessage';
import AppFormItem from 'components/atoms/AppFormItem';
import AppInput from 'components/atoms/AppInput';
import Validators from 'shared/validators';
import AppDatePicker from 'components/atoms/AppDatePicker';
import AppForm from 'components/atoms/AppForm';
import { loadState, saveState } from 'utils/LocalStore';
import { dateTimeFormat } from 'shared/constants/AppConst';
import { checkValidateForm } from 'utils/FormUtils';

const disableFutureDates = (current: Dayjs | null): boolean => {
  if (!current) return false;
  return current.isAfter(new Date(), 'day');
};

type FillInformationProps = {
  form: FormInstance;
  setDisabled: React.Dispatch<React.SetStateAction<boolean>>;
};
const FillInformation = (props: FillInformationProps) => {
  const { form, setDisabled } = props;
  const { currentUser } = useSelector<AppState, AppState['auth']>(
    ({ auth }) => auth,
  );
  const { messages } = useIntl();
  const { formatRequiredLabelId: frl, formatRequiredMessageId: frm } =
    useFormMessage();

  useEffect(() => {
    if (!currentUser) {
      form.resetFields();
      setDisabled(true);
      return;
    }

    const accountForm = loadState('accountForm') || {};
    const { email, name, birthday, createdDatePersonalId, personalId } =
      accountForm;

    const isDisabled = [
      email,
      name,
      birthday,
      createdDatePersonalId,
      personalId,
    ].some((field) => !field);
    setDisabled(isDisabled);

    // Gán giá trị cho form
    form.setFieldsValue({
      email,
      name,
      birthday: birthday ? dayjs(birthday, dateTimeFormat[0]) : null,
      createdDatePersonalId: createdDatePersonalId
        ? dayjs(createdDatePersonalId, dateTimeFormat[0])
        : null,
      personalId,
    });
  }, [currentUser, form]);

  const handleFieldsChange = (e) => {
    const { name, value: originalValue } = e[0];
    const dataFields = ['birthday', 'createdDatePersonalId'];
    let newValue = originalValue;
    if (dataFields.includes(name[0])) {
      newValue = originalValue ? originalValue.format(dateTimeFormat[0]) : null;
    }
    const accountForm = loadState('accountForm') || {};
    const newAccountForm = { ...accountForm, [name]: newValue };
    saveState('accountForm', newAccountForm);
    setDisabled(!checkValidateForm(form, []));
  };

  return (
    <AppForm form={form} layout="vertical" onFieldsChange={handleFieldsChange}>
      <Row gutter={[12, 12]}>
        <Col xs={24} md={12}>
          <AppFormItem
            name="email"
            label={frl('common.email')}
            rules={[
              { required: true, message: frm('common.email') },
              {
                validator: (_, v) => Validators.Email(v),
                message: messages['validator.email'] as string,
              },
            ]}
          >
            <AppInput
              disabled
              allowClear
              type="text"
              placeholder={messages['common.emailHint'] as string}
              maxLength={100}
            />
          </AppFormItem>
        </Col>
        <Col xs={24} md={12}>
          <AppFormItem
            name="name"
            label={frl('common.fullName')}
            rules={[{ required: true, message: frm('common.fullName') }]}
            normalize={(value) => value.trimStart()}
          >
            <AppInput
              type="text"
              placeholder={messages['common.fullNameHint'] as string}
              maxLength={255}
            />
          </AppFormItem>
        </Col>

        <Col xs={24} md={12}>
          <AppFormItem
            name="birthday"
            label={frl('common.dateOfBirth')}
            rules={[{ required: true, message: frm('common.dateOfBirth') }]}
            normalize={(value) => value.trimStart()}
          >
            <AppDatePicker disabledDate={disableFutureDates} />
          </AppFormItem>
        </Col>
        <Col xs={24} md={12}>
          <AppFormItem
            name="personalId"
            label={frl('common.identificationNumber')}
            rules={[
              { required: true, message: frm('common.identificationNumber') },
              {
                validator: (_, v) => Validators.MaxLength(v, 12),
                message: `Số CCCD tối đa 12 ký tự`,
              },
              {
                validator: (_, v) => Validators.MinLength(v, 9),
                message: `Số CCCD tối thiểu 9 ký tự`,
              },
            ]}
            normalize={(value) => value.trimStart()}
          >
            <AppInput
              type="text"
              placeholder={
                messages['common.identificationNumberHint'] as string
              }
              minLength={9}
              maxLength={12}
            />
          </AppFormItem>
        </Col>
        <Col xs={24} md={12}>
          <AppFormItem
            name="createdDatePersonalId"
            label={frl('common.identificationDate')}
            rules={[
              { required: true, message: frm('common.identificationDate') },
            ]}
          >
            <AppDatePicker disabledDate={disableFutureDates} />
          </AppFormItem>
        </Col>
      </Row>
    </AppForm>
  );
};

export default FillInformation;

import React, { useEffect, useState } from 'react';
import { useIntl } from 'react-intl';
import { Col, Form, InputRef, Row } from 'antd';
import { useDispatch, useSelector } from 'react-redux';
import { InfoCircleOutlined } from '@ant-design/icons';
import { AppState } from '@auth0/auth0-react';

import AppForm from 'components/atoms/AppForm';
import AppFormItem from 'components/atoms/AppFormItem';
import AppInput from 'components/atoms/AppInput';
import AppButton from 'components/atoms/AppButton';
import useFormMessage from '@crema/utility/hooks/useFormMessage';
import {
  onSkipUpdateCurrentUserFirstLogin,
  onUpdateCurrentUserFirstLogin,
} from 'redux/actions/Auth';
import { checkValidateForm } from 'utils/FormUtils';
import { usePreRenderActions } from '@crema/utility/PreRenderProvider';

const FirstSignup = () => {
  const { messages } = useIntl();
  const [form] = Form.useForm();

  const { roles } = useSelector<AppState, AppState['auth']>(({ auth }) => auth);
  const { getCurrentUser } = usePreRenderActions();
  const { formatRequiredLabelId: frl } = useFormMessage();
  const dispatch = useDispatch();
  const inputRef = React.useRef<InputRef>(null);
  const [disabled, setDisabled] = useState(true);
  const [submitLoading, setSubmitLoading] = useState(false);
  const [cancelLoading, setCancelLoading] = useState(false);
  const handleSubmit = async (values: any) => {
    setSubmitLoading(true);
    const res: any = await dispatch(onUpdateCurrentUserFirstLogin(values));
    const role = roles?.[0];
    await getCurrentUser(role);
    setSubmitLoading(false);
  };

  const handleSkipUpdate = async () => {
    setCancelLoading(true);
    await dispatch(onSkipUpdateCurrentUserFirstLogin());
    const role = roles?.[0];
    await getCurrentUser(role);
    setCancelLoading(false);
  };

  const handleFieldsChange = () => {
    const isValid = checkValidateForm(form, []);
    setDisabled(!isValid);
  };

  useEffect(() => {
    inputRef.current?.focus();
  }, []);

  return (
    <div className="info" style={{ maxWidth: '440px', width: '100%' }}>
      <Row gutter={[0, 24]}>
        <Col xs={24}>
          <h1>{messages['common.infoAccount'] as string}</h1>
        </Col>
        <Col xs={24}>
          <AppForm
            form={form}
            onFinish={handleSubmit}
            onFieldsChange={handleFieldsChange}
          >
            <AppFormItem
              name="name"
              label={frl('common.fullName')}
              rules={[
                {
                  required: true,
                  message: messages['validator.requiredDefault'] as string,
                },
                {
                  max: 255,
                },
              ]}
            >
              <AppInput
                ref={inputRef}
                type="text"
                placeholder={messages['common.fullNameHint'] as string}
                onInput={(e: React.ChangeEvent<HTMLInputElement>) => {
                  e.target.value = e.target.value.trimStart();
                }}
                onBlur={(e: React.FocusEvent<HTMLInputElement>) => {
                  e.target.value = e.target.value.trim();
                }}
              />
            </AppFormItem>
            <AppFormItem
              name="workspace"
              label={frl('common.nameWorkspace')}
              rules={[
                {
                  required: true,
                  message: messages['validator.requiredDefault'] as string,
                },
              ]}
              tooltip={{
                color: '#215DC4',
                title:
                  'Workspace là nơi dành riêng cho tổ chức hoặc nhóm thành viên làm việc cùng nhau.',
                icon: <InfoCircleOutlined />,
              }}
            >
              <AppInput
                type="text"
                placeholder={messages['common.nameWorkSpaceHint'] as string}
                maxLength={255}
                onInput={(e: React.ChangeEvent<HTMLInputElement>) => {
                  e.target.value = e.target.value.trimStart();
                }}
              />
            </AppFormItem>
            <div className="info__button">
              <AppButton
                type="default"
                htmlType="button"
                onClick={(e) => {
                  e.preventDefault();
                  handleSkipUpdate();
                }}
                loading={cancelLoading}
              >
                {messages['common.updateLater'] as string}
              </AppButton>
              <AppButton
                type="primary"
                htmlType="submit"
                disabled={disabled}
                loading={submitLoading}
              >
                {messages['common.saveAndNext'] as string}
              </AppButton>
            </div>
          </AppForm>
        </Col>
      </Row>
    </div>
  );
};

export default FirstSignup;

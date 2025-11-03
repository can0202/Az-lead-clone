import { Col, FormInstance, Row } from 'antd';
import { useEffect } from 'react';
import { useIntl } from 'react-intl';

import useFormMessage from '@crema/utility/hooks/useFormMessage';
import AppForm from 'components/atoms/AppForm';
import AppFormItem from 'components/atoms/AppFormItem';
import AppInput from 'components/atoms/AppInput';
import AppTextArea from 'components/atoms/AppTextArea';
import AppTypo from 'components/atoms/AppTypo';
import IntlMessages from '@crema/utility/IntlMessages';
import { AppModalProps } from 'components/molecules/AppModalV3';

import useJobTypesAddAndUpdate from './useFunc';

type PropsType = {
  form: FormInstance;
  record: any;
  handleChangeModalProps: (props: AppModalProps) => void;
};
const JobTypesAddAndUpdate = (props: PropsType) => {
  const { form, record, handleChangeModalProps } = props;
  const { messages } = useIntl();
  const {
    formatRequiredLabelId: frl,
    formatRequiredMessageId: frm,
    formatSelectRequiredMessageId: fsrm,
  } = useFormMessage();
  useEffect(() => {
    if (record) {
      form.setFieldsValue({
        name: record?.name,
        description: record?.description,
      });
    }
  }, [record]);

  const { handleFieldsChange } = useJobTypesAddAndUpdate(
    form,
    handleChangeModalProps,
  );

  return (
    <>
      <AppForm form={form} onFieldsChange={handleFieldsChange} preserve={false}>
        <Row gutter={[16, 16]}>
          <Col xs={24}>
            <AppFormItem
              label={frl('common.jobTypeName')}
              name="name"
              rules={[{ required: true, message: frm('common.jobTypeName') }]}
              normalize={(value) => value?.trimStart()}
            >
              <AppInput
                type="text"
                placeholder={messages['common.jobTypeNameHint'] as string}
                maxLength={255}
                onInput={(e: React.ChangeEvent<HTMLInputElement>) => {
                  e.target.value = e.target.value.trimStart();
                }}
              />
            </AppFormItem>
          </Col>
          <Col xs={24}>
            <AppFormItem
              label={messages['common.description'] as string}
              name="description"
            >
              <AppTextArea
                rows={5}
                placeholder={messages['common.descriptionHint'] as string}
              />
            </AppFormItem>
          </Col>
        </Row>
      </AppForm>
    </>
  );
};

export default JobTypesAddAndUpdate;

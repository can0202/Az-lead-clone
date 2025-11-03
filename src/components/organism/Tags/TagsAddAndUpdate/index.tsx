import { Col, ColorPicker, FormInstance, Row } from 'antd';
import { Color } from 'antd/es/color-picker';
import { useEffect, useState } from 'react';
import { useIntl } from 'react-intl';

import AppFormItem from 'components/atoms/AppFormItem';
import AppInput from 'components/atoms/AppInput';
import AppTextArea from 'components/atoms/AppTextArea';
import AppForm from 'components/atoms/AppForm';
import useFormMessage from '@crema/utility/hooks/useFormMessage';
import AppTypo from 'components/atoms/AppTypo';
import IntlMessages from '@crema/utility/IntlMessages';
import Validators from 'shared/validators';
import { AppModalProps } from 'components/molecules/AppModalV3';

import useTagsAddAndUpdate from './useFunc';

type PropsType = {
  form: FormInstance;
  record: any;
  handleChangeModalProps: (props: AppModalProps) => void;
};

const TagsAddAndUpdate = (props: PropsType) => {
  const { form, record, handleChangeModalProps } = props;
  const { messages } = useIntl();
  const {
    formatRequiredLabelId: frl,
    formatRequiredMessageId: frm,
    formatSelectRequiredMessageId: fsrm,
  } = useFormMessage();
  const [colorHex, setColorHex] = useState<any>('');
  const [formatHex, setFormatHex] = useState<any>('hex');

  const handleChangeColor = (color: Color) => {
    setColorHex(color);
    form.setFieldsValue({
      color: color.toHexString(),
    });
  };

  useEffect(() => {
    if (record) {
      form.setFieldsValue({
        name: record?.name,
        color: record?.color,
        description: record?.description,
      });
    } else {
      setColorHex('#316585');
      setFormatHex('hex');
      form.setFieldsValue({
        color: '#316585',
      });
    }
  }, [record]);

  const { handleFieldsChange } = useTagsAddAndUpdate(
    form,
    handleChangeModalProps,
  );

  return (
    <>
      <AppForm form={form} onFieldsChange={handleFieldsChange} preserve={false}>
        <Row gutter={[16, 16]}>
          <Col xs={24}>
            <Row gutter={[16, 16]}>
              <Col xs={24} md={12}>
                <AppFormItem
                  label={frl('common.tagName')}
                  name="name"
                  rules={[
                    { required: true, message: frm('common.tagName') },
                    {
                      validator: (_, v) => {
                        return Validators.Emoji(v);
                      },
                      message: 'Tên nhãn không được chứa ký tự đặc biệt',
                    },
                  ]}
                  normalize={(value) => value.trimStart()}
                >
                  <AppInput
                    type="text"
                    placeholder={messages['common.tagNameHint'] as string}
                    maxLength={255}
                  />
                </AppFormItem>
              </Col>
              <Col xs={24} md={12}>
                <AppFormItem
                  label={frl('common.color')}
                  name="color"
                  rules={[{ required: true, message: frm('common.color') }]}
                >
                  <ColorPicker
                    format={formatHex}
                    value={colorHex}
                    onChange={handleChangeColor}
                    onFormatChange={setFormatHex}
                  />
                </AppFormItem>
              </Col>
            </Row>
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

export default TagsAddAndUpdate;

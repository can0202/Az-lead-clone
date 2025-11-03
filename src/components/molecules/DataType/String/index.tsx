import { Col, Row } from 'antd';
import { useIntl } from 'react-intl';

import useFormMessage from '@crema/utility/hooks/useFormMessage';
import IntlMessages from '@crema/utility/IntlMessages';
import AppCheckbox from 'components/atoms/AppCheckbox';
import AppFormItem from 'components/atoms/AppFormItem';
import AppInputNumber, { NumberType } from 'components/atoms/AppInputNumber';

type PropsTypes = {
  disabled: boolean;
};
const PickListComponent = (props: PropsTypes) => {
  const { disabled } = props;
  const { messages } = useIntl();
  const {
    formatRequiredLabelId: frl,
    formatRequiredMessageId: frm,
    formatSelectRequiredMessageId: fsrm,
  } = useFormMessage();
  return (
    <>
      <Row gutter={[16, 16]}>
        <Col span={24}>
          <Row gutter={[16, 8]}>
            <Col xs={24} md={12}>
              <AppFormItem
                name={'minLength'}
                // required
                label={messages['common.minimumNumberOfCharacters'] as string}
                // rules={[
                //   {
                //     required: true,
                //     message: frm('common.minimumNumberOfCharacters'),
                //   },
                // ]}
              >
                <AppInputNumber
                  numberType={NumberType.INTEGER}
                  disabled={disabled}
                  placeholder={
                    messages['common.minimumNumberOfCharactersHint'] as string
                  }
                  max={10000} // Nghiệp vụ ngày 24/09: Tối đa 10000 ký tự nếu là trường ký tự, và không có dấu phẩy giứa các số
                />
              </AppFormItem>
            </Col>
            <Col xs={24} md={12}>
              <AppFormItem
                name={'maxLength'}
                required
                label={frl('common.maximumNumberOfCharacters')}
                rules={[
                  {
                    required: true,
                    message: frm('common.maximumNumberOfCharacters'),
                  },
                ]}
              >
                <AppInputNumber
                  numberType={NumberType.INTEGER}
                  disabled={disabled}
                  placeholder={
                    messages['common.maximumNumberOfCharactersHint'] as string
                  }
                  decimalSeparator=","
                  max={10000} // Nghiệp vụ ngày 24/09: Tối đa 10000 ký tự nếu là trường ký tự, và không có dấu phẩy giứa các số
                  maxLength={6}
                />
              </AppFormItem>
            </Col>
          </Row>
        </Col>
        <Col>
          <AppFormItem name={'isRequired'} valuePropName="checked">
            <AppCheckbox disabled={disabled}>
              <IntlMessages id={'common.required'} />
            </AppCheckbox>
          </AppFormItem>
          <AppFormItem name={'isNotDuplicate'} valuePropName="checked">
            <AppCheckbox disabled={disabled}>
              <IntlMessages id={'common.notAllowDuplicate'} />
            </AppCheckbox>
          </AppFormItem>
        </Col>
      </Row>
    </>
  );
};
export default PickListComponent;

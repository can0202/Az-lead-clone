import { Col, Row } from 'antd';
import { useIntl } from 'react-intl';

import useFormMessage from '@crema/utility/hooks/useFormMessage';
import IntlMessages from '@crema/utility/IntlMessages';
import AppCheckbox from 'components/atoms/AppCheckbox';
import AppFormItem from 'components/atoms/AppFormItem';
import AppInput from 'components/atoms/AppInput';
import AppInputNumber, { NumberType } from 'components/atoms/AppInputNumber';

type PropsTypes = {
  disabled: boolean;
};
const NumberComponent = (props: PropsTypes) => {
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
                name={'minValue'}
                label={messages['common.minValue'] as string}
              >
                <AppInputNumber
                  numberType={NumberType.INTEGER}
                  placeholder={messages['common.minValueHint'] as string}
                  disabled={disabled}
                  formatter={(value) =>
                    `${value}`.replace(/\B(?=(\d{3})+(?!\d))/g, ',')
                  }
                />
              </AppFormItem>
            </Col>
            <Col xs={24} md={12}>
              <AppFormItem
                name={'maxValue'}
                label={frl('common.maxValue')}
                rules={[{ required: true, message: frm('common.maxValue') }]}
              >
                <AppInputNumber
                  numberType={NumberType.INTEGER}
                  placeholder={messages['common.maxValueHint'] as string}
                  disabled={disabled}
                  formatter={(value) =>
                    `${value}`.replace(/\B(?=(\d{3})+(?!\d))/g, ',')
                  }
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
          <AppFormItem name={'isInteger'} valuePropName="checked">
            <AppCheckbox disabled={disabled}>
              <IntlMessages id={'common.doNotDisplayDecimal'} />
            </AppCheckbox>
          </AppFormItem>
        </Col>
      </Row>
    </>
  );
};
export default NumberComponent;

import { Col, Row } from 'antd';
import { useIntl } from 'react-intl';

import useFormMessage from '@crema/utility/hooks/useFormMessage';
import IntlMessages from '@crema/utility/IntlMessages';
import AppCheckbox from 'components/atoms/AppCheckbox';
import AppFormItem from 'components/atoms/AppFormItem';

type PropsTypes = {
  disabled: boolean;
};
const DateComponent = (props: PropsTypes) => {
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
        <Col>
          <AppFormItem name={'isRequired'} valuePropName="checked">
            <AppCheckbox disabled={disabled}>
              <IntlMessages id={'common.required'} />
            </AppCheckbox>
          </AppFormItem>
        </Col>
      </Row>
    </>
  );
};
export default DateComponent;

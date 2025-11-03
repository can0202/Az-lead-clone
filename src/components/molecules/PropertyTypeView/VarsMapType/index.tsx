import { Col, Row } from 'antd';

import IntlMessages from '@crema/utility/IntlMessages';
import AppCheckbox from 'components/atoms/AppCheckbox';
type PropsTypes = {
  record: any;
};
const VarsMapType = (props: PropsTypes) => {
  const { record } = props;
  return (
    <Row gutter={[0, 0]}>
      <Col xs={24}>
        <AppCheckbox
          checked={record?.isRequired}
          // disabled={record?.isRequired}
          disabled
        >
          <IntlMessages id="common.required" />
        </AppCheckbox>
      </Col>
    </Row>
  );
};
export default VarsMapType;

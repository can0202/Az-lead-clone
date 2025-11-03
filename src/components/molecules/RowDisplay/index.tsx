import { Col, Row } from 'antd';

import IntlMessages from '@crema/utility/IntlMessages';
import AppText from 'components/atoms/AppText';
type RowDisplayType = {
  labelId: string;
  valueId: string;
};
const RowDisplay = (props: RowDisplayType) => {
  const { labelId, valueId } = props;
  return (
    <Row gutter={[8, 8]}>
      <Col xs={12} style={{ textAlign: 'left' }}>
        <AppText ellipsis type="secondary">
          <IntlMessages id={labelId || '-'} />
        </AppText>
      </Col>
      <Col xs={12} style={{ textAlign: 'right' }}>
        <AppText strong>
          <IntlMessages id={valueId || '-'} />
        </AppText>
      </Col>
    </Row>
  );
};

export default RowDisplay;

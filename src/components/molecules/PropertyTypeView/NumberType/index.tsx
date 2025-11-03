import { Col, Row } from 'antd';

import IntlMessages from '@crema/utility/IntlMessages';
import AppCheckbox from 'components/atoms/AppCheckbox';
import AppText from 'components/atoms/AppText';

import styles from '../style.module.scss';
import { FormatNumberDisplay } from '../../../../helpers/FormatNumber';
type PropsTypes = {
  record: any;
};
const NumberType = (props: PropsTypes) => {
  const { record } = props;
  return (
    <>
      <Row gutter={[16, 16]}>
        <Col xs={24}>
          <Row gutter={[0, 8]}>
            <Col xs={24}>
              <AppCheckbox
                checked={record?.isRequired}
                // disabled={record?.isRequired}
                disabled
              >
                <IntlMessages id="common.required" />
              </AppCheckbox>
            </Col>
            <Col xs={24}>
              <AppCheckbox
                checked={record?.isInteger}
                // disabled={record?.isInteger}
                disabled
              >
                <IntlMessages id={'common.doNotDisplayDecimal'} />
              </AppCheckbox>
            </Col>
          </Row>
        </Col>
      </Row>
    </>
  );
};
export default NumberType;

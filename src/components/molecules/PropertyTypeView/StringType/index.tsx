import { Col, Row } from 'antd';
import { useIntl } from 'react-intl';

import RowDividerDisplay from 'components/molecules/RowDividerDisplay';
import AppText from 'components/atoms/AppText';
import IntlMessages from '@crema/utility/IntlMessages';
import AppCheckbox from 'components/atoms/AppCheckbox';

import styles from '../style.module.scss';

type PropsTypes = {
  record: any;
};
const StringType = (props: PropsTypes) => {
  const { record } = props;
  return (
    <Row gutter={[16, 16]}>
      <Col xs={24}>
        <Row gutter={[0, 8]}>
          <Col xs={24}>
            <AppCheckbox
              checked={record?.isRequired}
              // disabled={!record?.isRequired}
              disabled
            >
              <IntlMessages id="common.required" />
            </AppCheckbox>
          </Col>
          <Col xs={24}>
            <AppCheckbox
              // disabled={!record?.isNotDuplicate}
              disabled
              checked={record?.isNotDuplicate}
            >
              <span>Không cho trùng dữ liệu</span>
            </AppCheckbox>
          </Col>
        </Row>
      </Col>
    </Row>
  );
};
export default StringType;

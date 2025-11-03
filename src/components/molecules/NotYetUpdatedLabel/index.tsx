import { Col, Row } from 'antd';
import { useIntl } from 'react-intl';

import AppCheckbox from 'components/atoms/AppCheckbox';
import AppText from 'components/atoms/AppText';
import IntlMessages from '@crema/utility/IntlMessages';

import styles from './index.module.scss';

type NotYetUpdatedLabelProps = {
  labelId: string;
  fieldName: string;
  checked: boolean;
  onChange: (e: any, fieldName: string) => void;
};
const NotYetUpdatedLabel = (props: NotYetUpdatedLabelProps) => {
  const { messages } = useIntl();
  const { labelId, fieldName, checked, onChange } = props;
  return (
    <Row justify={'space-between'} style={{ width: '100%' }}>
      <Col>
        <AppText strong>{messages[labelId] as string}</AppText>
      </Col>
      <Col style={{ textAlign: 'right', marginRight: -16 }}>
        <AppCheckbox
          className={styles.not_yet_updated_checkbox}
          style={{ fontWeight: 400 }}
          checked={checked}
          onChange={(e) => onChange(e, fieldName)}
        >
          <IntlMessages id={'common.notYetUpdated'} />
        </AppCheckbox>
      </Col>
    </Row>
  );
};

export default NotYetUpdatedLabel;

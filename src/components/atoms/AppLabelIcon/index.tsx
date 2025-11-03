import { Col, Image, Row, Tooltip } from 'antd';
import { useIntl } from 'react-intl';

import IntlMessages from '@crema/utility/IntlMessages';
import LoadingIcon from 'assets/task/status.svg';

import AppTypo from '../AppTypo';
import styles from './style.module.scss';
import AppText from '../AppText';

interface AppLabelIconProps {
  labelId: string;
  icon?: any;
}
const AppLabelIcon = (props: AppLabelIconProps) => {
  const { labelId, icon } = props;
  const { messages } = useIntl();
  return (
    <Row
      gutter={[8, 4]}
      align={'middle'}
      style={{ width: '100%' }}
      className={styles.app_label_icon}
    >
      {icon && (
        <Col>
          <Image src={icon?.src} alt="" preview={false} />
        </Col>
      )}

      <Col>
        <Tooltip title={messages[labelId] as string}>
          <AppText ellipsis>
            <IntlMessages id={labelId} />
          </AppText>
        </Tooltip>
      </Col>
    </Row>
  );
};

export default AppLabelIcon;

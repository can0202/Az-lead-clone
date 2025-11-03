import { Col, Row, Tooltip } from 'antd';
import { useIntl } from 'react-intl';
import clsx from 'clsx';

import AppText from 'components/atoms/AppText';
import IntlMessages from '@crema/utility/IntlMessages';
import AppParagraph from 'components/atoms/AppPharagraph';

import styles from './index.module.scss';
type RowDisplayType = {
  labelId: string;
  valueId: string;
  ellipsis?: boolean;
  responsiveType?: 'basic' | 'haft' | 'full';
  divider?: boolean;
  color?: React.ReactNode;
};
const RowDisplayV2 = (props: RowDisplayType) => {
  const { messages } = useIntl();
  const {
    labelId,
    valueId,
    ellipsis = true,
    responsiveType = 'basic',
    divider = false,
    color,
  } = props;
  return (
    <Row
      // gutter={[8, 8]}
      className={clsx({
        [styles.row_display]: true,
        [styles.divider]: divider,
        [styles.basic]: responsiveType === 'basic',
      })}
      wrap={false}
    >
      <Col style={{ textAlign: 'left' }}>
        <Tooltip
          title={
            labelId
              ? messages[labelId]
                ? (messages[labelId] as string)
                : labelId
              : null
          }
        >
          <AppParagraph type="secondary" ellipsis={ellipsis}>
            <IntlMessages id={labelId || '-'} />
          </AppParagraph>
        </Tooltip>
      </Col>
      <Col flex={'auto'} style={{ justifyContent: 'flex-end' }}>
        {color ? (
          color
        ) : (
          <Tooltip
            title={
              valueId
                ? messages[valueId]
                  ? (messages[valueId] as string)
                  : valueId
                : null
            }
          >
            <AppText ellipsis={ellipsis} style={{ textAlign: 'right' }}>
              <IntlMessages id={valueId || '-'} />
            </AppText>
          </Tooltip>
        )}
      </Col>
    </Row>
  );
};

export default RowDisplayV2;

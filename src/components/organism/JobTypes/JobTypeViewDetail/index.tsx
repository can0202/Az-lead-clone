import { Col, Row } from 'antd';
import { useIntl } from 'react-intl';

import IntlMessages from '@crema/utility/IntlMessages';
import AppText from 'components/atoms/AppText';
import RowDisplayV2 from 'components/molecules/RowDisplayV2';
import DescriptionDisplay from 'components/molecules/DescriptionDisplay';

import styles from './style.module.scss';

type PropsTypes = {
  record: any;
};
const JobTypeViewDetail = (props: PropsTypes) => {
  const { messages } = useIntl();
  const { record } = props;
  return (
    <Row gutter={[16, 16]}>
      <Col xs={24}>
        <RowDisplayV2
          labelId="common.jobTypeName"
          valueId={record?.name}
          divider={true}
          ellipsis={false}
          responsiveType="basic"
        />
      </Col>
      <Col xs={24}>
        <DescriptionDisplay description={record?.description} />
      </Col>
    </Row>
  );
};

export default JobTypeViewDetail;

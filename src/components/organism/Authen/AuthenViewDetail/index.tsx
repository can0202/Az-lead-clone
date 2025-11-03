import { Col, Row } from 'antd';

import IntlMessages from '@crema/utility/IntlMessages';
import AppText from 'components/atoms/AppText';
import RowDisplayV2 from 'components/molecules/RowDisplayV2';
import DescriptionDisplay from 'components/molecules/DescriptionDisplay';

type PropsTypes = {
  record: any;
};
const AuthenViewDetail = (props: PropsTypes) => {
  const { record } = props;

  return (
    <Row gutter={[16, 16]}>
      {/* <Col xs={24}>
        <AppText strong>
          <IntlMessages id="common.generalInfomation" />
        </AppText>
      </Col> */}
      <Col xs={24}>
        <RowDisplayV2
          responsiveType="basic"
          labelId="common.roleName"
          valueId={record?.name}
          ellipsis={false}
          divider={true}
        />
      </Col>
      <Col xs={24}>
        <DescriptionDisplay description={record?.description} />
      </Col>
    </Row>
  );
};

export default AuthenViewDetail;

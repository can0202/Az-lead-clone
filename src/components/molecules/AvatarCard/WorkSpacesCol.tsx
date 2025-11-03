import { Col, Row, Tooltip } from 'antd';

import IntlMessages from '@crema/utility/IntlMessages';
import AppParagraph from 'components/atoms/AppPharagraph';
import AppText from 'components/atoms/AppText';

type Props = {
  department: any;
  position: any;
};
const WorkSpacesCol = (props: Props) => {
  const { department, position } = props;
  return (
    <Row gutter={[8, 8]}>
      <Col xs={12}>
        <AppParagraph type="secondary">
          <IntlMessages id="common.position" />
        </AppParagraph>
        <Tooltip title={position?.name}>
          <AppText strong ellipsis>
            {position?.name}
          </AppText>
        </Tooltip>
      </Col>
      <Col xs={12}>
        <AppParagraph type="secondary">
          <IntlMessages id="common.department" />
        </AppParagraph>
        <Tooltip title={department?.name}>
          <AppText strong ellipsis>
            {department?.name}
          </AppText>
        </Tooltip>
      </Col>
    </Row>
  );
};

export default WorkSpacesCol;

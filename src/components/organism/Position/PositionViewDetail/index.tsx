import { Col, Row, Tooltip } from 'antd';

import RowDisplayV2 from 'components/molecules/RowDisplayV2';
import DescriptionDisplay from 'components/molecules/DescriptionDisplay';
import AppTag from 'components/atoms/AppTag';
import AppText from 'components/atoms/AppText';
import IntlMessages from '@crema/utility/IntlMessages';
import RowDividerDisplay from 'components/molecules/RowDividerDisplay';

type PropsTypes = {
  record: any;
};
const PositionViewDetail = (props: PropsTypes) => {
  const { record } = props;
  const roles = record?.roles || [];

  return (
    <Row gutter={[16, 16]}>
      <Col xs={24}>
        <RowDisplayV2
          labelId="common.positionName"
          valueId={record?.name}
          divider={true}
          ellipsis={true}
        />
      </Col>
      <Col xs={24}>
        <RowDividerDisplay
          labelId="common.permissionGroup"
          valueId={roles
            ?.map((item: any) => item?.name || item?.code)
            ?.join(', ')}
          isTag={true}
          color={roles?.map((item: any) => item?.color)?.join(', ')}
          arrObj={roles?.map((item: any) => item)}
        />
      </Col>

      <Col xs={24}>
        <DescriptionDisplay description={record?.description} isHtml={false} />
      </Col>
    </Row>
  );
};

export default PositionViewDetail;

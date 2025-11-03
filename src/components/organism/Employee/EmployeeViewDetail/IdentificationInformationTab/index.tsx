import { Col, Row, Space } from 'antd';

import RegisterInfo from './RegisterInfo';
import { useIdentificationInformationTab } from './useIdentificationInformationTab';
import { ApprovalHistoryTable } from './ApprovalHistoryTable';
import AccountAuthentication from '../../AccountAuthentication';

type PropsTypes = {
  record: any;
  activeValue: string;
};
const IdentificationInformationTab = (props: PropsTypes) => {
  const { record, activeValue } = props;
  const { loading, employee, approvalHistories } =
    useIdentificationInformationTab(record, activeValue);

  return (
    <div
      style={{
        overflow: 'auto',
        overflowX: 'hidden',
        paddingRight: 8,
        height: '100%',
      }}
    >
      <Row gutter={[0, 24]}>
        <Col xs={24}>
          <RegisterInfo record={employee} />
        </Col>
        <Col xs={24}>
          <AccountAuthentication record={employee} />
        </Col>
        <Col xs={24}>
          <ApprovalHistoryTable
            loading={loading}
            dataSource={approvalHistories}
          />
        </Col>
      </Row>
    </div>
  );
};

export default IdentificationInformationTab;

import { Col, Row } from 'antd';
import { useIntl } from 'react-intl';

import AppText from 'components/atoms/AppText';

const UploadNote = () => {
  const { messages } = useIntl();
  return (
    <Row gutter={[0, 6]}>
      <Col xs={24}>
        <AppText className="sm_title" style={{ marginBottom: '8px' }}>
          {messages['common.attachedFiles'] as string}
        </AppText>
      </Col>
    </Row>
  );
};

export default UploadNote;

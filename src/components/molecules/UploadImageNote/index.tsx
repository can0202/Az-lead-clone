import { Col, Row } from 'antd';
import { useIntl } from 'react-intl';

import AppParagraph from 'components/atoms/AppPharagraph';
import AppText from 'components/atoms/AppText';

const UploadImageNote = () => {
  const { messages } = useIntl();
  return (
    <Row gutter={[0, 6]}>
      <Col xs={24}>
        <AppText className="sm_title">
          {messages['common.image'] as string}
        </AppText>
      </Col>
      <Col xs={24}>
        <AppParagraph type="secondary" style={{ marginLeft: 4 }}>
          &#x2022; {messages['common.uploadImageNote1'] as string}
        </AppParagraph>
        <AppParagraph type="secondary" style={{ marginLeft: 4 }}>
          &#x2022; {messages['common.uploadImageNote2'] as string}
        </AppParagraph>
      </Col>
    </Row>
  );
};

export default UploadImageNote;

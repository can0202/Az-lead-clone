import { Col, Image, Row } from 'antd';
import React, { memo } from 'react';
import { useIntl } from 'react-intl';

import AppButton from 'components/atoms/AppButton';
import successImg from 'assets/image/successEmail.png';

type PropsTypes = {
  handleLogin: () => void;
};

const VerifySuccess = (props: PropsTypes) => {
  const { handleLogin } = props;
  const { messages } = useIntl();
  return (
    <Row className="verify-error" gutter={[0, 24]}>
      <Col xs={24}>
        <div className="verification_email__content__success">
          <h1>{messages['common.passwordResetSuccess'] as string}</h1>
          <p style={{ marginTop: '12px' }}>
            {messages['common.notiResetSuccess'] as string}
          </p>
        </div>
      </Col>
      <Col xs={24} style={{ textAlign: 'center' }}>
        <Image src={successImg.src} loading="lazy" alt="Logo" preview={false} />
      </Col>
      <Col xs={24} style={{ textAlign: 'center' }}>
        <AppButton type="primary" onClick={handleLogin}>
          {messages['common.login'] as string}
        </AppButton>
      </Col>
    </Row>
  );
};

export default memo(VerifySuccess);

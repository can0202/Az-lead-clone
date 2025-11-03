import { Col, Image, Row } from 'antd';
import React, { memo } from 'react';
import { useIntl } from 'react-intl';

import AppButton from 'components/atoms/AppButton';
import VerifyFail from 'assets/email-verify/verify-fail.svg';

type PropsTypes = {
  handleLogin: () => void;
};

const VerifyError = (props: PropsTypes) => {
  const { handleLogin } = props;
  const { messages } = useIntl();
  return (
    <Row className="verify-error" gutter={[0, 24]}>
      <Col xs={24} style={{ textAlign: 'center' }}>
        <Image
          src={VerifyFail.src}
          loading="lazy"
          alt="Logo"
          preview={false}
          style={{ width: '230px' }}
        />
      </Col>
      <Col xs={24}>
        <div className="verification_email__content">
          <h4>Đặt lại mật khẩu thất bại</h4>
          <p>
            Liên kết đặt lại mật khẩu này đã được sử dụng hoặc đã hết hạn. Vui
            lòng yêu cầu đặt lại mật khẩu mới.
          </p>
        </div>
      </Col>
      <Col xs={24} style={{ textAlign: 'center' }}>
        <AppButton type="primary" onClick={handleLogin}>
          {messages['common.login'] as string}
        </AppButton>
      </Col>
    </Row>
  );
};

export default memo(VerifyError);

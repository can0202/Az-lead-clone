import { Col, Flex, Row } from 'antd';

import AppParagraph from 'components/atoms/AppPharagraph';
import RowDividerDisplay from 'components/molecules/RowDividerDisplay';

const RegisterInfo = ({ record }) => {
  return (
    <Row gutter={[0, 16]}>
      <Col xs={24}>
        <AppParagraph strong>Thông tin đăng ký</AppParagraph>
      </Col>
      <Col xs={24}>
        <Row gutter={[12, 12]}>
          <Col xs={24} md={12}>
            <RowDividerDisplay
              labelId="common.fullName"
              valueId={record?.name}
            />
          </Col>
          <Col xs={24} md={12}>
            <RowDividerDisplay labelId="common.email" valueId={record?.email} />
          </Col>
          <Col xs={24} md={12}>
            <RowDividerDisplay
              labelId="common.dateOfBirth"
              valueId={record?.birthday}
            />
          </Col>
          <Col xs={24} md={12}>
            <RowDividerDisplay
              labelId="common.identificationNumber"
              valueId={record?.personalId}
            />
          </Col>
          <Col xs={24} md={12}>
            <RowDividerDisplay
              labelId="common.identificationDate"
              valueId={record?.createdDatePersonalId}
            />
          </Col>
          <Col xs={24} md={12}>
            <RowDividerDisplay
              labelId="common.dateOfSendingIdentificationInformation"
              valueId={record?.verificationSubmitDate}
            />
          </Col>
        </Row>
      </Col>
    </Row>
  );
};

export default RegisterInfo;

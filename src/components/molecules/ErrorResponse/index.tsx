import { Col, Image, Row, Space } from 'antd';

import Image403 from 'assets/error/403.svg';
import Image404 from 'assets/error/404.svg';
import AppText from 'components/atoms/AppText';
import {
  API_RESPONSE_CODE,
  SUB_CODE_RESPONSE,
} from 'shared/constants/AppVariables';
import { APIResponse } from 'types/models/Common';

import styles from './style.module.scss';
type ErrorResponseProps = {
  data: APIResponse;
};
const ErrorResponse = (props: ErrorResponseProps) => {
  const { data } = props;
  const code = data?.code;
  const subCode = data?.subCode;
  const message = data?.message || 'Có lỗi xảy ra, vui lòng thử lại!';
  return (
    <Space className={styles.error_response}>
      <Row gutter={[8, 8]}>
        <Col xs={24}>
          <Image
            src={
              subCode == SUB_CODE_RESPONSE.NOT_FOUND ||
              code == API_RESPONSE_CODE.NOT_FOUND
                ? Image404.src
                : Image403.src
            }
            alt=""
            preview={false}
          />
        </Col>
        <Col xs={24}>
          <AppText strong>{message}</AppText>
        </Col>
      </Row>
    </Space>
  );
};

export default ErrorResponse;

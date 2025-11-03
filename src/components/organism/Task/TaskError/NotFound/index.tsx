import Image from 'next/image';
import { Col, Divider, Row } from 'antd';
import { useRouter } from 'next/navigation';

import NotFoundImg from 'assets/error/task-not-found.svg';
import AppText from 'components/atoms/AppText';
import AppButton from 'components/atoms/AppButton';
import { initialUrl } from 'shared/constants/AppConst';

type Props = {
  title?: string;
};
const NotFound = (props: Props) => {
  const { title } = props;
  const route = useRouter();
  return (
    <Row justify="center" align="middle">
      <Col xs={24} style={{ textAlign: 'center' }}>
        <Image src={NotFoundImg} alt="not found" width={594} height={459} />
      </Col>
      <Col
        xs={24}
        style={{
          textAlign: 'center',
        }}
      >
        <h1>Thông báo</h1>
        <Divider
          style={{ minWidth: '300px', width: '300px', margin: '16px auto' }}
        />
        <Row gutter={[10, 10]}>
          <Col xs={24}>
            <AppText strong>
              {title ? title : 'Có lỗi xảy ra. Vui lòng thử lại!'}
            </AppText>
          </Col>
          <Col xs={24}>
            <AppButton
              style={{ width: 'auto' }}
              type="primary"
              onClick={() => {
                route.push(initialUrl);
              }}
            >
              Quay lại trang chủ
            </AppButton>
          </Col>
        </Row>
      </Col>
    </Row>
  );
};
export default NotFound;

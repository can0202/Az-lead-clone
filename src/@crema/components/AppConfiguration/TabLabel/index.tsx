import IntlMessages from '@crema/utility/IntlMessages';
import { Col, Row } from 'antd';
import Image from 'next/image';
type TabLalProps = {
  image: any;
  labelId: string;
};
const TabLabel = (props: TabLalProps) => {
  const { image, labelId } = props;
  return (
    <Row gutter={[8, 0]}>
      <Col>
        <Image src={image.src} alt="" width={22} height={22} />
      </Col>
      <Col>
        <IntlMessages id={labelId} />
      </Col>
    </Row>
  );
};

export default TabLabel;

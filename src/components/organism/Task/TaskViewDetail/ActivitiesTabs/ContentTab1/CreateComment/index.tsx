import { Col, Row } from 'antd';
import { useState } from 'react';

import AppButton from 'components/atoms/AppButton';
import AppInlineEditor from 'components/atoms/AppInlineEditor';

const CreateComment = () => {
  const [data, setData] = useState('');
  return (
    <Row>
      <Col xs={24}>
        <AppInlineEditor
          data={data}
          setData={setData}
          placeholder="Thêm thảo luận"
        />
      </Col>
      <Col xs={24}>
        <Row gutter={[10, 10]} justify={'end'}>
          <Col flex={'88px'}>
            <AppButton type="primary" ghost>
              Hủy
            </AppButton>
          </Col>
          <Col flex={'88px'}>
            <AppButton type="primary">Hủy</AppButton>
          </Col>
        </Row>
      </Col>
    </Row>
  );
};

export default CreateComment;

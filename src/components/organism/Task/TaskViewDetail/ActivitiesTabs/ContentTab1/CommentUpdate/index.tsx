import { Col, Row } from 'antd';

import { AttachmentType } from 'shared/constants/AppVariables';
import AppText from 'components/atoms/AppText';
import IntlMessages from '@crema/utility/IntlMessages';
import EditorV2 from 'components/atoms/EditorV2';

type PropsTypes = {
  mentions: Array<any>;
  comment: string;
  setComment: (data: string) => void;
};
const CommentUpdate = (props: PropsTypes) => {
  const { mentions, comment, setComment } = props;
  return (
    <Row gutter={[10, 10]}>
      <Col xs={24}>
        <AppText>Chỉnh sửa thảo luận của bạn</AppText>
      </Col>
      <Col xs={24}>
        <AppText strong>
          <IntlMessages id="common.discuss" />
        </AppText>
      </Col>
      <Col xs={24}>
        <EditorV2
          data={comment}
          setData={setComment}
          mentions={mentions}
          uploadType={AttachmentType.FILE_TASK_EDITOR}
        />
      </Col>
    </Row>
  );
};

export default CommentUpdate;

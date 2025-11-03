import { Col, Image, Row } from 'antd';

import { getExtensionFileIcon } from 'utils/FileHelper';

import AppText from '../AppText';

type PropsTypes = {
  fileName: string;
};
const FileRender = (props: PropsTypes) => {
  const { fileName } = props;
  return (
    <Row
      gutter={[8, 8]}
      align={'middle'}
      wrap={false}
      style={{
        borderRadius: '8px',
        border: '1px solid #E0E3E6',
        padding: '8px',
        width: '100%',
        margin: 0,
      }}
    >
      <Col>
        <Image
          width={36}
          height={36}
          src={getExtensionFileIcon(fileName)}
          alt={`${fileName}`}
          preview={false}
        />
      </Col>
      <Col flex={'auto'} className="limit-text limit-text-1">
        <AppText ellipsis>{fileName}</AppText>
      </Col>
    </Row>
  );
};
export default FileRender;

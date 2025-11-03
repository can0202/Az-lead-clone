import dynamic from 'next/dynamic';
import { useEffect, useState } from 'react';
import { Col, Row } from 'antd';
import { memo } from 'react';

import { AttachmentType } from 'shared/constants/AppVariables';
import IntlMessages from '@crema/utility/IntlMessages';

import styles from './style.module.scss';

const Editor = dynamic(() => import('../EditorV2/EditorGlobal'), {
  ssr: false,
});

type PropsTypes = {
  mentions?: Array<any>;
  data: string;
  setData: (data: string) => void;
  isEditor?: boolean;
  setIsEditor?: any;
};

const AppEditorCollapsed = (props: PropsTypes) => {
  const { data = '', setData, mentions, isEditor, setIsEditor } = props;
  const [isEditorLoaded, setIsEditorLoaded] = useState(false);

  useEffect(() => {
    const prefetchEditor = async () => {
      await import('../EditorV2/EditorGlobal');
      setIsEditorLoaded(true);
    };
    prefetchEditor();
  }, [mentions]);

  return (
    <Row justify="end" className={styles.comment}>
      <Col hidden={isEditor} xs={24}>
        <p className="comment_add" onClick={() => setIsEditor(!isEditor)}>
          <span>
            <IntlMessages id="common.addComment" />
          </span>
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="20"
            height="20"
            viewBox="0 0 20 20"
            fill="none"
          >
            <path
              fillRule="evenodd"
              clipRule="evenodd"
              d="M10.0003 3.54077C10.3455 3.54077 10.6253 3.82059 10.6253 4.16577V9.3741H15.8337C16.1788 9.3741 16.4587 9.65393 16.4587 9.9991C16.4587 10.3443 16.1788 10.6241 15.8337 10.6241H10.6253V15.8324C10.6253 16.1776 10.3455 16.4574 10.0003 16.4574C9.65515 16.4574 9.37533 16.1776 9.37533 15.8324V10.6241H4.16699C3.82181 10.6241 3.54199 10.3443 3.54199 9.9991C3.54199 9.65393 3.82181 9.3741 4.16699 9.3741H9.37533V4.16577C9.37533 3.82059 9.65515 3.54077 10.0003 3.54077Z"
              fill="#215DC4"
            />
          </svg>
        </p>
      </Col>
      <Col xs={24} hidden={!isEditor}>
        {isEditorLoaded ? (
          <Editor
            data={data}
            setData={setData}
            mentions={mentions}
            uploadType={AttachmentType.FILE_TASK_EDITOR}
          />
        ) : (
          <div>Loading Editor ...</div>
        )}
      </Col>
    </Row>
  );
};

export default memo(AppEditorCollapsed);

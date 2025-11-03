import React, { useEffect, useRef, useState } from 'react';

import './index.css';
import AppText from 'components/atoms/AppText';
type Props = {
  content: string | React.ReactNode;
};
const ViewMore = (props: Props) => {
  const { content } = props;
  const contentRef = useRef(null);

  const [isExpanded, setIsExpanded] = useState(false);

  const toggleContent = () => {
    setIsExpanded(!isExpanded);
  };

  const [isButtonVisible, setIsButtonVisible] = useState(false);

  // Check the content height and decide whether to show the button
  useEffect(() => {
    if (contentRef.current) {
      const contentHeight = contentRef.current.scrollHeight;
      if (contentHeight > 150) {
        setIsButtonVisible(true);
      } else {
        setIsButtonVisible(false);
      }
    }
  }, []);

  return (
    <div className="content-container">
      <AppText
        className="sm_title"
        style={{ color: '#9FA6AD', marginBottom: 8 }}
      >
        Nội dung
      </AppText>
      <div ref={contentRef} className="content-short">
        <div dangerouslySetInnerHTML={{ __html: content }} />
      </div>

      {/* {isButtonVisible && (
        <div className="view-more-container">
          <span onClick={toggleContent} className="view-more-button">
            {isExpanded ? 'Thu gọn' : 'Xem thêm'}
          </span>
        </div>
      )} */}
    </div>
  );
};

export default ViewMore;

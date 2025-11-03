import { Col, Row } from 'antd';
import { useEffect, useRef, useState } from 'react';

import AppText from 'components/atoms/AppText';

import styles from './style.module.scss';

const DescriptionDisplay = ({
  description,
  title = 'Mô tả',
  isDescription = true,
  loadmore = true,
  isHtml = true,
}) => {
  const contentRef = useRef<HTMLDivElement>(null);
  const [isExpanded, setIsExpanded] = useState(false);
  const [isOverflowing, setIsOverflowing] = useState(false);
  const descriptionText = isHtml
    ? description
    : description
        ?.replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/\n/g, '<br />');

  useEffect(() => {
    const element = contentRef.current;
    if (element) {
      setIsOverflowing(element.scrollHeight > 130);
    }
  }, [descriptionText]);

  return (
    <div className={styles.description_display}>
      <Row gutter={[0, 8]}>
        <Col xs={24}>
          <AppText style={{ color: '#5E6368' }}>{title}</AppText>
        </Col>
        <Col
          xs={24}
          className={`${styles.contentContainer} ${
            isExpanded ? styles.expanded : styles.collapsed
          }`}
        >
          {descriptionText?.replace(/<([^>]+)>/gi, '') ? (
            <div
              ref={contentRef}
              dangerouslySetInnerHTML={{
                __html: descriptionText as string,
              }}
            />
          ) : (
            <AppText>
              {isDescription ? 'Chưa có mô tả' : 'Chưa có ghi chú'}
            </AppText>
          )}
        </Col>
        {loadmore && isOverflowing && (
          <Col xs={24} style={{ textAlign: 'center' }}>
            <a
              className={styles.toggleButton}
              onClick={() => setIsExpanded((prev) => !prev)}
            >
              {isExpanded ? 'Ẩn bớt' : 'Xem thêm'}
            </a>
          </Col>
        )}
      </Row>
    </div>
  );
};

export default DescriptionDisplay;

import { Avatar, Col, List, Menu, Row, Tooltip } from 'antd';
import { AiOutlineEllipsis } from 'react-icons/ai';
import { useEffect, useState } from 'react';

import AppControlAction from 'components/atoms/AppControlAction';
import EmptyAvatar from 'assets/profile/empty-avatar.svg';
import IntlMessages from '@crema/utility/IntlMessages';
import AppPopover from 'components/atoms/AppPopover';
import AppParagraph from 'components/atoms/AppPharagraph';

import styles from './styles.module.scss';

type PropsTypes = {
  item: any;
  index: number;
  handleDeleteComment: (commentCode: string) => void;
  handleUpdateComment: (item: any) => void;
};
const CommentItem = (props: PropsTypes) => {
  const { item, index, handleDeleteComment, handleUpdateComment } = props;
  const [isActive, setIsActive] = useState(false);
  const [countHtml, setCountHtml] = useState(0);
  const [imagesLength, setImagesLength] = useState(0);

  const handleClick = () => {
    setIsActive(!isActive);
  };

  const avatar = item?.createdBy?.avatar ?? EmptyAvatar.src;
  const content = (
    <div style={{ display: 'flex' }}>
      <Menu className="popover-menu">
        <Menu.Item
          key={1}
          onClick={() => {
            handleUpdateComment(item);
          }}
        >
          <AppControlAction variant="edit" />
          <IntlMessages id="common.editComment" />
        </Menu.Item>
        <Menu.Item
          key={2}
          onClick={() => {
            const commentCode = item?.code;
            handleDeleteComment(commentCode);
          }}
        >
          <AppControlAction variant="delete" />
          <IntlMessages id="common.deleteComment" />
        </Menu.Item>
      </Menu>
    </div>
  );
  const itemContent = item?.content;
  useEffect(() => {
    if (itemContent) {
      const parser = new DOMParser();
      const doc = parser.parseFromString(itemContent, 'text/html');
      const images = doc.querySelectorAll('img');
      setImagesLength(images?.length);
      const text = doc.body.textContent || '';
      const wordCount = text?.length;
      setCountHtml(wordCount);
    }
  }, [item]);

  return (
    <List.Item className={styles.commentItem}>
      <List.Item.Meta
        style={{ alignItems: 'center' }}
        title={item.title}
        description={
          <Row gutter={[0, 10]} align={'middle'} justify={'space-between'}>
            <Col xs={20} className={styles.top_left}>
              <Row gutter={[8, 16]} align={'middle'} wrap={false}>
                <Col flex={'50px'}>
                  <Avatar src={avatar} size={40} />
                </Col>
                <Col flex={'auto'}>
                  <Tooltip title={item?.createdBy?.name ?? ''}>
                    <AppParagraph
                      ellipsis
                      style={{ maxWidth: 200 }}
                    >{`${item?.createdBy?.name ?? ''}`}</AppParagraph>
                  </Tooltip>
                  <span>{item?.createdDate ?? ''}</span>
                </Col>
              </Row>
            </Col>
            <Col xs={4} className={styles.top_right}>
              <AppPopover content={content} placement="rightBottom" zIndex={99}>
                <AiOutlineEllipsis
                  onClick={(e) => e.stopPropagation()}
                  style={{
                    cursor: 'pointer',
                    fontSize: '22px',
                    display: 'inline-flex',
                    borderRadius: '4px',
                  }}
                />
              </AppPopover>
            </Col>
            <Col xs={24} className={styles.bottom}>
              <Row align={'middle'} justify={'space-between'}>
                <Col xs={24} className="content">
                  <div
                    className={`content__post ${isActive ? 'active' : ''}`}
                    dangerouslySetInnerHTML={{
                      __html: item?.content ?? '',
                    }}
                  />
                  {(countHtml > 180 || imagesLength > 0) && (
                    <div className="overview-content" onClick={handleClick}>
                      <div className="overview_more">
                        {isActive ? 'Thu gọn' : 'Xem thêm'}
                      </div>
                    </div>
                  )}
                </Col>
              </Row>
            </Col>
          </Row>
        }
      />
    </List.Item>
  );
};

export default CommentItem;

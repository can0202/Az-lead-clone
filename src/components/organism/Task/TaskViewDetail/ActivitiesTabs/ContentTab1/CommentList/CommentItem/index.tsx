import { Avatar, Col, List, Menu, Row, Tooltip } from 'antd';
import { AiOutlineEllipsis } from 'react-icons/ai';
import { memo, useEffect, useState } from 'react';

import AppControlAction from 'components/atoms/AppControlAction';
import EmptyAvatar from 'assets/profile/empty-avatar.svg';
import IntlMessages from '@crema/utility/IntlMessages';
import AppPopover from 'components/atoms/AppPopover';
import AppParagraph from 'components/atoms/AppPharagraph';
import AvatarRender from 'components/molecules/AvatarRender';

import styles from './styles.module.scss';
import ViewMore from '../ViewMore';

type PropsTypes = {
  item: any;
  index: number;
  handleDeleteComment: (commentCode: string) => void;
  handleUpdateComment: (item: any) => void;
};
const CommentItem = (props: PropsTypes) => {
  const { item, index, handleDeleteComment, handleUpdateComment } = props;
  const avatar = item?.createdBy?.avatar ?? EmptyAvatar.src;
  const actions: Array<string> = ['EDIT', 'DELETE'];
  const actionsEnable: Array<string> = item?.actionsEnable;
  const showFeature = actionsEnable.some((i) => actions.includes(i));

  const content = showFeature && (
    <div style={{ display: 'flex' }}>
      <Menu className="popover-menu">
        {actionsEnable.includes('EDIT') && (
          <Menu.Item
            key={1}
            onClick={() => {
              handleUpdateComment(item);
            }}
          >
            <AppControlAction variant="edit" />
            <IntlMessages id="common.editComment" />
          </Menu.Item>
        )}
        {actionsEnable.includes('DELETE') && (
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
        )}
      </Menu>
    </div>
  );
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
                  <AvatarRender
                    avatar={avatar}
                    name={item?.createdBy?.name}
                    size={40}
                  />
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
            {showFeature && (
              <Col xs={4} className={styles.top_right}>
                <AppPopover
                  content={content}
                  placement="rightBottom"
                  zIndex={99}
                >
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
            )}

            <Col xs={24} className={styles.bottom}>
              <ViewMore content={item?.content} />
            </Col>
          </Row>
        }
      />
    </List.Item>
  );
};

export default memo(CommentItem);

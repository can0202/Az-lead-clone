import { Avatar, Col, List, Row } from 'antd';
import React, { useEffect, useState } from 'react';

import EmptyAvatar from 'assets/profile/empty-avatar.svg';
import AppTypo from 'components/atoms/AppTypo';
import AvatarRender from 'components/molecules/AvatarRender';

import styles from './style.module.scss';
type PropsTypes = {
  item: any;
  index: number;
};
const LogItem = (props: PropsTypes) => {
  const { item, index } = props;
  const [isActive, setIsActive] = useState(false);
  const [countHtml, setCountHtml] = useState(0);
  const avatar = item?.createdBy?.avatar ?? EmptyAvatar.src;

  const itemContent = item?.detailDescription;
  useEffect(() => {
    if (itemContent) {
      const parser = new DOMParser();
      const doc = parser.parseFromString(itemContent, 'text/html');
      const text = doc.body.textContent || '';
      const wordCount = text?.length;
      setCountHtml(wordCount);
    }
  }, [item]);

  const handleClick = () => {
    setIsActive(!isActive);
  };

  return (
    <List.Item className={styles.commentItem}>
      <List.Item.Meta
        style={{ alignItems: 'center' }}
        title={item.title}
        description={
          <Row gutter={[0, 10]} align={'middle'} justify={'space-between'}>
            <Col xs={24} className={styles.top_left}>
              <Row
                gutter={[8, 0]}
                align={'middle'}
                style={{ flexFlow: 'nowrap' }}
              >
                <Col>
                  <AvatarRender
                    avatar={avatar}
                    name={item?.createdBy?.name}
                    size={40}
                  />
                </Col>
                <Col>
                  <p className="limit-text limit-text-1">
                    {item?.createdBy?.name ?? ''}
                  </p>
                  <span className="limit-text limit-text-1">
                    {item?.createdDate ?? ''}
                  </span>
                </Col>
              </Row>
            </Col>
            <Col xs={24} className={styles.bottom}>
              <Row gutter={[0, 6]} align={'middle'} justify={'space-between'}>
                <Col xs={24}>
                  <Row className="bottom_row">
                    <Col xs={6} className="bottom_col_left">
                      <AppTypo variant="p-md-reg">Loại</AppTypo>
                    </Col>
                    <Col xs={18} className="bottom_col_right">
                      {item?.type?.name}
                    </Col>
                  </Row>
                </Col>
                {item?.detailDescription && (
                  <Col xs={24} className="content">
                    <Row className="bottom_row">
                      <Col xs={24} className="bottom_col_right">
                        <div
                          className={`content__post ${isActive ? 'active' : ''}`}
                          dangerouslySetInnerHTML={{
                            __html: item?.detailDescription ?? '',
                          }}
                        />
                      </Col>
                    </Row>

                    {countHtml > 180 && (
                      <div className="overview-content" onClick={handleClick}>
                        <div className="overview_more">
                          {isActive ? 'Thu gọn' : 'Xem thêm'}
                        </div>
                      </div>
                    )}
                  </Col>
                )}
              </Row>
            </Col>
          </Row>
        }
      />
    </List.Item>
  );
};

export default LogItem;

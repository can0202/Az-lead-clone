import { Avatar, Col, Row } from 'antd';
import React from 'react';
import EmptyAvatar from 'assets/profile/empty-avatar.svg';

type PropsType = {
  item: any;
  handleGetItem: (e: any) => void;
  activeId?: any;
};

const CardItem = (props: PropsType) => {
  const { item, handleGetItem, activeId } = props;
  return (
    <div
      className="item"
      onClick={() => {
        handleGetItem(item);
      }}
    >
      <Row
        align={'middle'}
        wrap={false}
        className={`item-info ${activeId === item?.id ? 'active' : ''}`}
        style={{ gap: '12px' }}
      >
        <Col>
          <Avatar
            size={44}
            shape="circle"
            src={item?.avatar ?? EmptyAvatar.src}
          />
        </Col>
        <Col>
          <h4 className="limit-text limit-text-1">{item?.name || '--'}</h4>
          <ul>
            {item?.phone && <li>{item?.phone}</li>}
            {item?.email && <li>{item?.email}</li>}
          </ul>
        </Col>
      </Row>
    </div>
  );
};

export default CardItem;

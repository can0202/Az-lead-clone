import { Avatar, Col, List, Row } from 'antd';
import React from 'react';

import AppText from 'components/atoms/AppText';
import AppParagraph from 'components/atoms/AppPharagraph';
import AppTag from 'components/atoms/AppTag';
import AppPopover from 'components/atoms/AppPopover';

import AvatarRender from '../AvatarRender';
import styles from './style.module.scss';
import AvatarGroupDisplay from '../AvatarGroupDisplay';
import AvatarCard from '../AvatarCard';

type PropsType = {
  item: any;
  isActivity?: boolean;
};

const Item = (props: PropsType) => {
  const { item, isActivity } = props;
  const handleClickItem = (webUrl: string) => {
    window.open(webUrl, '_blank');
  };

  return (
    <List.Item
      onClick={() => {
        handleClickItem(item?.webUrl);
      }}
    >
      <List.Item.Meta
        avatar={
          // item?.createdBy?.department tạm thời check để cho section thảo luận k bị lỗi, do BE chưa update trường này lên. Mới update cho Hoạt động gần đây
          item?.createdBy?.department ? (
            <AvatarGroupDisplay items={[item?.createdBy]} size={44} />
          ) : (
            <AvatarRender
              avatar={item?.avatar}
              size={44}
              name={!isActivity ? item?.name : item?.createdBy?.name}
            />
          )
        }
        title={
          <Row
            gutter={[8, 8]}
            justify={'space-between'}
            wrap={false}
            align={'middle'}
          >
            <Col flex={'auto'}>
              <AppText ellipsis style={{ fontWeight: '500', marginBottom: 4 }}>
                {!isActivity ? item?.name : item?.title}
              </AppText>
              <AppParagraph ellipsis className={styles.content}>
                {!isActivity
                  ? `${item?.code}: ${item?.content || '-'}`
                  : item?.content}
              </AppParagraph>
            </Col>
            <Col flex={'150px'} style={{ textAlign: 'right' }}>
              <AppTag title={item?.timeAgo} />
            </Col>
          </Row>
        }
      />
    </List.Item>
  );
};

export default Item;

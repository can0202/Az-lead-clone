import { Col, List, Row } from 'antd';
import { memo } from 'react';

import AppText from 'components/atoms/AppText';
import AppParagraph from 'components/atoms/AppPharagraph';

import styles from './style.module.scss';
import WorkSpacesCol from './WorkSpacesCol';
import AvatarRender from '../AvatarRender';

type PropsTypes = {
  items: any;
};
const AvatarCard = (props: PropsTypes) => {
  const { items } = props;
  const department = items[0]?.department;
  const position = items[0]?.position;
  return (
    <Row gutter={[16, 0]} className={styles.avatar_card_container}>
      <Col xs={24} className={styles.avatar_card_col}>
        <List
          className={styles.avatar_card_list}
          style={{ width: '100%' }}
          itemLayout="horizontal"
          dataSource={items}
          renderItem={(item: any, index) => (
            <List.Item style={{ width: '100%' }}>
              <List.Item.Meta
                style={{ width: '100%' }}
                avatar={
                  <AvatarRender
                    avatar={item?.avatar}
                    name={item?.name}
                    size={40}
                  />
                }
                title={<AppText strong>{item?.name ?? item?.email}</AppText>}
                description={
                  <AppParagraph ellipsis>
                    {`${item?.email ? item?.email : ''} ${item?.phone ? ' - ' + item?.phone : ''}`}
                  </AppParagraph>
                }
              />
            </List.Item>
          )}
        />
      </Col>
      <Col xs={24}>
        <Row gutter={[16, 0]}>
          <Col
            xs={24}
            className={styles.avatar_card_col}
            style={{ padding: '8px' }}
          >
            <WorkSpacesCol department={department} position={position} />
          </Col>
        </Row>
      </Col>
    </Row>
  );
};

export default memo(AvatarCard);

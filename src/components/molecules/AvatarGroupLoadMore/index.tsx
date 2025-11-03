import { Avatar, Col, List, Row } from 'antd';

import AppText from 'components/atoms/AppText';
import EmptyAvatar from 'assets/profile/empty-avatar.svg';
import AppParagraph from 'components/atoms/AppPharagraph';
import IntlMessages from '@crema/utility/IntlMessages';

import styles from './style.module.scss';
import AvatarRender from '../AvatarRender';

type PropsTypes = {
  items: Array<any>;
};
const AvatarGroupLoadMore = (props: PropsTypes) => {
  const { items } = props;
  return (
    <Row className={styles.avatar_group}>
      <Col xs={24} className="col_num">
        <AppParagraph type="secondary">Số lượng</AppParagraph>
        <AppText strong>
          {items?.length}{' '}
          <span style={{ textTransform: 'lowercase' }}>
            <IntlMessages id="common.personnel" />
          </span>
        </AppText>
      </Col>
      <Col xs={24}>
        <List
          className={styles.avatar_group_load_more}
          style={{ width: '100%' }}
          itemLayout="horizontal"
          dataSource={items}
          renderItem={(item: any, index) => (
            <List.Item style={{ width: '100%' }}>
              <List.Item.Meta
                style={{ width: '100%', paddingBottom: '8px' }}
                avatar={
                  <AvatarRender
                    avatar={item?.avatar}
                    name={item?.name}
                    size={36}
                  />
                  // <Avatar src={item?.avatar ?? EmptyAvatar.src} size={36} />
                }
                title={
                  <AppText style={{ fontWeight: '600' }}>
                    {item?.name ?? item?.phone}
                  </AppText>
                }
                description={
                  <AppText
                    ellipsis
                    type="secondary"
                    style={{ fontSize: '12px', maxWidth: '300px' }}
                  >
                    {`${item?.codeDisplay} ${item?.position?.name ? ' - ' + item?.position?.name : ''} ${item?.department?.name ? ' - ' + item?.department?.name : ''}`}
                  </AppText>
                }
              />
            </List.Item>
          )}
        />
      </Col>
    </Row>
  );
};

export default AvatarGroupLoadMore;

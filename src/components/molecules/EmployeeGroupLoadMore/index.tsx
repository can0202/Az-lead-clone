import { Avatar, Col, List, Row } from 'antd';

import AppText from 'components/atoms/AppText';
import EmptyAvatar from 'assets/profile/empty-avatar.svg';
import AppParagraph from 'components/atoms/AppPharagraph';
import IntlMessages from '@crema/utility/IntlMessages';

import styles from './style.module.scss';

type PropsTypes = {
  items: Array<any>;
};
const EmployeeGroupLoadMore = (props: PropsTypes) => {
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
                  <Avatar
                    src={item?.avatar ?? EmptyAvatar.src}
                    size={36}
                    style={{ border: '1px solid #d9d9d9' }}
                  />
                }
                title={<AppText strong>{item?.name ?? item?.phone}</AppText>}
                description={
                  <AppParagraph
                    ellipsis
                    type="secondary"
                    style={{ fontSize: '12px' }}
                  >
                    {`${item?.codeDisplay} ${item?.position?.name ? ' - ' + item?.position?.name : ''} ${item?.department?.name ? ' - ' + item?.department?.name : ''}`}
                  </AppParagraph>
                }
              />
            </List.Item>
          )}
        />
      </Col>
    </Row>
  );
};

export default EmployeeGroupLoadMore;

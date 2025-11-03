import { Avatar, Col, Row } from 'antd';
import { GroupProps } from 'antd/es/avatar';

import AppPopover from 'components/atoms/AppPopover';

import AvatarCard from '../AvatarCard';
import AvatarGroupLoadMore from '../AvatarGroupLoadMore';
import styles from './style.module.scss';
import AvatarRender from '../AvatarRender';

type AvatarGroupDisplayProps = {
  items: Array<any>;
  justify?:
    | 'center'
    | 'start'
    | 'end'
    | 'space-around'
    | 'space-between'
    | 'space-evenly';

  size?: number;
};
const AvatarGroupDisplay = (props: AvatarGroupDisplayProps & GroupProps) => {
  const { items, maxCount = 3, justify, size = 28 } = props;
  const popoverItems: Array<any> = items?.slice(maxCount) || [];
  return (
    <Row
      align={'middle'}
      wrap={false}
      justify={justify || 'center'}
      onClick={(e) => {
        e.stopPropagation();
      }}
      onDoubleClick={(e) => {
        e.stopPropagation();
      }}
    >
      <Col style={{ display: 'flex' }}>
        <Avatar.Group {...props}>
          {items?.slice(0, maxCount).map((item: any, index) => (
            <AppPopover
              zIndex={999}
              trigger={'hover'}
              placement="topLeft"
              title={
                index > maxCount - 1 ? (
                  <AvatarGroupLoadMore items={popoverItems} />
                ) : (
                  <AvatarCard items={[item]} />
                )
              }
              style={{ cursor: 'pointer' }}
              key={index}
              overlayClassName="avatar-card-popover"
            >
              {/* Phải thêm thẻ <>  thì mới hiển thị được AvatarRender */}
              <>
                <AvatarRender
                  key={index}
                  avatar={item?.avatar}
                  name={item?.name}
                  size={size}
                />
              </>
            </AppPopover>
          ))}
        </Avatar.Group>
      </Col>
      {popoverItems?.length > 0 && (
        <Col className={styles.avatar_group_count_container}>
          <AppPopover
            title={<AvatarGroupLoadMore items={popoverItems} />}
            style={{ cursor: 'pointer' }}
            overlayClassName="avatar-card-popover avatar-card-popover-count"
            trigger={'hover'}
            zIndex={999}
          >
            <span
              className={styles.avatar_group_count}
            >{`+${popoverItems.length}`}</span>
          </AppPopover>
        </Col>
      )}
    </Row>
  );
};

export default AvatarGroupDisplay;

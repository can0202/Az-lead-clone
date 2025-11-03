import { Image, List } from 'antd';
import EmptyAvatar from 'assets/profile/empty-avatar.svg';
import AppControlAction from 'components/atoms/AppControlAction';
import AppText from 'components/atoms/AppText';
import AppDrawer from 'components/molecules/AppDrawer';
import { useState } from 'react';
import { InviteInfoType } from '../..';
import { INVITEMODE } from 'redux/actions/EnterpriseMembers';
type MemberItemType = {
  item: any;
  type: INVITEMODE;
  handleShowInvite?: (info: InviteInfoType) => void;
};
const MemberItem = (props: MemberItemType) => {
  const { item, type, handleShowInvite } = props;
  const [drawerOpen, setDrawerOpen] = useState(false);
  return (
    <>
      <List.Item
        extra={
          <span
            style={{ cursor: 'pointer' }}
            onClick={() => {
              const info: InviteInfoType = {
                item,
                type: type,
              };
              handleShowInvite?.(info);
            }}
          >
            <AppControlAction variant="view" />
          </span>
        }
      >
        <List.Item.Meta
          avatar={
            <Image
              src={item?.avatar ?? EmptyAvatar.src}
              alt=""
              width={60}
              height={60}
              preview={false}
              style={{ borderRadius: '50%', border: '1px solid #f0f0f0' }}
            />
          }
          title={
            <AppText strong ellipsis>
              {item?.name}
            </AppText>
          }
          description={
            <AppText type="secondary" ellipsis style={{ fontSize: '13px' }}>
              {item?.phone} &#x2022; {item?.email}
            </AppText>
          }
        />
      </List.Item>
      <AppDrawer drawerOpen={drawerOpen} setDrawerOpen={setDrawerOpen} />
    </>
  );
};

export default MemberItem;

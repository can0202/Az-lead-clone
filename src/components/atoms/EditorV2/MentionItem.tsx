import { List } from 'antd';

import AvatarRender from 'components/molecules/AvatarRender';

import AppText from '../AppText';

const MentionItem = ({ item }) => {
  const avatar = item?.avatar;
  const name = item?.name;
  const role = `${item?.codeDisplay} - ${item?.position?.name} - ${item?.department?.name}`;
  return (
    <List.Item key={item.id}>
      <List.Item.Meta
        avatar={<AvatarRender avatar={avatar} name={name} size={40} />}
        title={
          <AppText strong ellipsis>
            {item?.name}
          </AppText>
        }
        description={<AppText ellipsis>{role}</AppText>}
      />
    </List.Item>
  );
};

export default MentionItem;

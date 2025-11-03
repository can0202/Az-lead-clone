import { Flex, Tooltip } from 'antd';

import AppText from 'components/atoms/AppText';
import AvatarRender from 'components/molecules/AvatarRender';

type PropsTypes = {
  avatar: any;
  name: string;
  item?: any;
};

const RadioItem = (props: PropsTypes) => {
  const { avatar, name, item } = props;

  return (
    <Flex gap={8} align="center">
      <AvatarRender avatar={avatar} size={44} name={item?.name} />
      <Tooltip title={name} color="#316585">
        <AppText ellipsis>{name}</AppText>
      </Tooltip>
    </Flex>
  );
};

export default RadioItem;

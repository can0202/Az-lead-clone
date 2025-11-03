import { Avatar, Flex } from 'antd';

import EmptyAvatar from 'assets/profile/empty-avatar.svg';

import styles from './style.module.scss';

export const getLastWordInitial = (name: string) => {
  if (!name) return '';
  const words = name?.trim()?.split(' ');
  return words?.length > 0 ? words[words?.length - 1][0]?.toUpperCase() : '';
};
type AvatarRenderProps = {
  name?: string;
  avatar?: string;
  size?: number;
};
const AvatarRender = (props: AvatarRenderProps) => {
  const { avatar, name, size = 44 } = props;
  return (
    <div className="avatar" style={{ width: size, height: size }}>
      {avatar ? (
        <Avatar
          style={{ cursor: 'pointer' }}
          src={avatar ?? EmptyAvatar.src}
          alt="avatar"
          size={size}
          className={styles.avatar}
        />
      ) : (
        <Flex
          style={{
            cursor: 'pointer',
            width: size + 1,
            height: size + 1,
            borderRadius: '50%',
            background: '#EAF0F3',
            color: '#316585',
            border: '1px solid #FCFCFC',
            fontWeight: 500,
            fontSize: 14,
          }}
          align="center"
          justify="center"
        >
          {getLastWordInitial(name)}
        </Flex>
      )}
    </div>
  );
};

export default AvatarRender;

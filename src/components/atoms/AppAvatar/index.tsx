import { Avatar, Flex, Image } from 'antd';
import React from 'react';

import EmptyAvatar from 'assets/profile/empty-avatar.svg';
import { getLastWordInitial } from 'components/molecules/AvatarRender';

import styles from './style.module.scss';

type PropsAvatar = {
  preview?: boolean;
  avatar?: string;
  width?: number;
  height?: number;
  name?: string;
};

const AppAvatar = (props: PropsAvatar) => {
  const { avatar, preview = true, width = 80, height = 80, name } = props;
  return (
    <div className={styles.app_avatar}>
      {avatar ? (
        <Image
          src={avatar}
          alt=""
          width={width}
          height={height}
          preview={preview}
        />
      ) : (
        <>
          {name ? (
            <Flex
              style={{
                cursor: 'pointer',
                width: width,
                height: height,
                borderRadius: '50%',
                background: '#EAF0F3',
                color: '#316585',
                border: '4px solid #FCFCFC',
                fontWeight: 500,
                fontSize: 25,
              }}
              align="center"
              justify="center"
              className="avatar_text"
            >
              {getLastWordInitial(name)}
            </Flex>
          ) : (
            <Image
              src={EmptyAvatar.src}
              alt=""
              width={width}
              height={height}
              preview={preview}
            />
          )}
        </>
      )}
    </div>
  );
};

export default AppAvatar;

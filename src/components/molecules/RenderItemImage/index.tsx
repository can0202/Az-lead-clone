import React, { useEffect } from 'react';
import { Checkbox, Image } from 'antd';

import AppButton from 'components/atoms/AppButton';
import ErrorImage from 'assets/inventories/error-image.svg';

import styles from './style.module.scss';
type PropsTypes = {
  file: any;
  remove: any;
  isAvatar?: boolean;
  handleSetAvatar?: (file: any) => void;
};
const RenderItemImage = (props: PropsTypes) => {
  const { file, remove, isAvatar, handleSetAvatar } = props;
  const error = file?.status == 'error';

  return (
    <div className={styles.item_image}>
      <AppButton type="default" onClick={remove} style={{ zIndex: 999 }}>
        <svg
          xmlns="http://www.w3.org/2000/svg"
          width="20"
          height="20"
          viewBox="0 0 20 20"
          fill="none"
        >
          <rect width="20" height="20" rx="10" fill="white" />
          <path
            fill-rule="evenodd"
            clip-rule="evenodd"
            d="M18.3332 9.99996C18.3332 14.6023 14.6022 18.3333 9.99984 18.3333C5.39746 18.3333 1.6665 14.6023 1.6665 9.99996C1.6665 5.39759 5.39746 1.66663 9.99984 1.66663C14.6022 1.66663 18.3332 5.39759 18.3332 9.99996ZM7.47453 7.47467C7.71861 7.23059 8.11433 7.23059 8.35841 7.47467L9.99981 9.11607L11.6412 7.47468C11.8853 7.23061 12.281 7.23061 12.5251 7.47468C12.7692 7.71876 12.7692 8.11449 12.5251 8.35857L10.8837 9.99995L12.5251 11.6413C12.7691 11.8854 12.7691 12.2811 12.5251 12.5252C12.281 12.7693 11.8853 12.7693 11.6412 12.5252L9.99981 10.8838L8.35843 12.5252C8.11435 12.7693 7.71862 12.7693 7.47455 12.5252C7.23047 12.2811 7.23047 11.8854 7.47455 11.6413L9.11593 9.99995L7.47453 8.35855C7.23045 8.11447 7.23045 7.71875 7.47453 7.47467Z"
            fill="#316585"
          />
        </svg>
      </AppButton>
      <Image
        className={styles.image}
        src={error ? ErrorImage.src : file?.url}
        alt=""
      />
      {isAvatar && <div className={styles.avatar}>Ảnh đại diện</div>}
      <div className={styles.checkbox}>
        <p>Ảnh đại diện</p>
        <Checkbox onChange={() => handleSetAvatar?.(file)} checked={isAvatar} />
      </div>
    </div>
  );
};

export default RenderItemImage;

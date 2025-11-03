import { Image } from 'antd';

import styles from './index.module.scss';
type ImagePreviewProps = {
  src: any;
  isAvatar?: boolean;
};
const ImagePreview = (props: ImagePreviewProps) => {
  const { src, isAvatar } = props;

  return (
    <div className={styles.image_preview}>
      <Image src={src} alt="" preview={true} loading="lazy" />
      {isAvatar && <div className={styles.avatar}>Ảnh đại diện</div>}
    </div>
  );
};

export default ImagePreview;

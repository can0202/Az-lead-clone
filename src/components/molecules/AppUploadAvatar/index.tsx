import { Avatar, Col, Image, Row, Upload } from 'antd';
import React from 'react';
import ImgCrop from 'antd-img-crop';
import { useIntl } from 'react-intl';

import camera from 'assets/icon/camera_pro.svg';
import AppTypo from 'components/atoms/AppTypo';
import AppButton from 'components/atoms/AppButton';
import deleteIcon from 'assets/icon/deleteIcon.svg';
import AppAvatar from 'components/atoms/AppAvatar';

import styles from './style.module.scss';

type PropsType = {
  avatar: any;
  onUploadAvatar: (payload: any) => void;
  onDeleteAvatar?: () => void;
  isShowDelete?: boolean;
  isShowTitle?: boolean;
  name?: string;
};

const AppUploadAvatar = (props: PropsType) => {
  const {
    avatar,
    onUploadAvatar,
    onDeleteAvatar,
    isShowDelete = false,
    isShowTitle = true,
    name,
  } = props;
  const { messages } = useIntl();
  return (
    <Row
      style={{ gap: 16 }}
      align={'middle'}
      className={styles.upload_avatar}
      wrap={false}
    >
      <Col className={styles.info_avatar}>
        <AppAvatar avatar={avatar} width={96} height={96} name={name} />
        {isShowDelete && avatar && (
          <div className={styles.avatar_delete}>
            <AppButton type="link" onClick={onDeleteAvatar}>
              <Image src={deleteIcon.src} alt="Xóa" preview={false} />
            </AppButton>
          </div>
        )}

        <ImgCrop
          rotationSlider
          quality={1}
          modalTitle="Chỉnh sửa"
          modalClassName="avatar-img-crop"
          onModalOk={onUploadAvatar}
          showReset
          resetText="Đặt lại"
          modalOk="Xác nhận"
          modalCancel="Hủy"
        >
          <Upload listType="picture-card" fileList={[]}>
            <Image src={camera.src} alt="" preview={false} />
          </Upload>
        </ImgCrop>
      </Col>
      <Col>
        <AppTypo variant="p-md-reg">
          <span style={{ color: '#5E6368' }}>
            Chỉ tải ảnh PNG, JPG, hoặc JPEG với dung lượng tối đa 20MB
          </span>
        </AppTypo>
      </Col>
    </Row>
  );
};

export default AppUploadAvatar;

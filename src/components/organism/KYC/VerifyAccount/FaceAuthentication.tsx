/* eslint-disable @next/next/no-img-element */
import React, { useEffect, useRef, useState } from 'react';
import { Button, Flex, Image, Space } from 'antd';
import styled from 'styled-components';

import AppText from 'components/atoms/AppText';
import AuthenIcon from 'assets/kyc/authen.svg';
import AppModalV3, { AppModalProps } from 'components/molecules/AppModalV3';
import DeleteIcon from 'assets/kyc/delete.svg';
import { loadState, saveState } from 'utils/LocalStore';

import FaceAuthenticationNote from './FaceAuthenticationNote';
import styles from './faceauthen.module.scss';
import WebcamCapture from './WebcamCapture';

const SpaceStyled = styled(Space)`
  width: 100%;
  text-align: center;
  .ant-space-item {
    display: flex;
    align-items: center;
    justify-content: center;
    text-align: center;
  }
`;

type FaceAuthenticationProps = {
  setDisabled: React.Dispatch<React.SetStateAction<boolean>>;
};
const FaceAuthentication = (props: FaceAuthenticationProps) => {
  const { setDisabled } = props;
  const [modalProps, setModalProps] = React.useState<AppModalProps>({});

  const [videoURL, setVideoURL] = useState(null);
  const [imageSrc, setImageSrc] = useState(null);
  const [videoBlob, setVideoBlob] = useState(null);
  const [thumbnail, setThumbnail] = useState('');
  const imgRef = useRef(null);

  const blobToBase64 = (blob: Blob): Promise<string> => {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onloadend = () => {
        const result = reader.result;
        if (typeof result === 'string') {
          resolve(result);
        } else {
          reject(new Error('Kết quả không phải là chuỗi'));
        }
      };
      reader.onerror = (error) => reject(error);
      reader.readAsDataURL(blob);
    });
  };

  const handleAfterCapture = async (videoURL, videoBlob, imageSrc) => {
    imgRef.current = imageSrc;
    setImageSrc(imageSrc);
    setVideoURL(videoURL);
    setVideoBlob(videoBlob);
    localStorage.setItem('capturedImage', imageSrc);
    const videoBase64 = await blobToBase64(videoBlob);
    localStorage.setItem('capturedVideo', videoBase64);
  };

  const handleConfirm = () => {
    const imageSrc = imgRef.current;
    setThumbnail(imageSrc || '');
    setModalProps((pre) => ({ ...pre, open: false }));
    setDisabled(false);
  };

  const handleOpenModal = () => {
    setModalProps({
      open: true,
      title: 'Xác thực khuôn mặt',
      children: (
        <WebcamCapture
          handleAfterCapture={handleAfterCapture}
          setModalProps={setModalProps}
        />
      ),
      okText: 'Xác nhận',
      cancelText: 'Hủy',
      onCancel: () => setModalProps((pre) => ({ ...pre, open: false })),
      onOk: () => handleConfirm(),
      onClosable: () => setModalProps((pre) => ({ ...pre, open: false })),
      width: 480,
      disabled: true,
      styles: {
        body: {
          height: 400,
        },
      },
    });
  };

  useEffect(() => {
    const imageSrc = loadState('accountFileAttachments');
    const EMPLOYEE_FACE_IMAGE = imageSrc?.EMPLOYEE_FACE_IMAGE?.[0]?.url;
    if (EMPLOYEE_FACE_IMAGE) {
      setThumbnail(EMPLOYEE_FACE_IMAGE);
    }
    setDisabled(!EMPLOYEE_FACE_IMAGE);
  }, []);
  const handleDeleteCapture = () => {
    setThumbnail('');
    const accountFileAttachments = loadState('accountFileAttachments') || {};
    saveState('accountFileAttachments', {
      ...accountFileAttachments,
      EMPLOYEE_FACE_IMAGE: '',
    });
    setDisabled(true);
  };
  return (
    <Space
      direction="vertical"
      size={16}
      className={styles.faceauthen_container}
    >
      <AppModalV3 {...modalProps} />
      <FaceAuthenticationNote />
      <SpaceStyled direction="vertical" size={16}>
        <AppText strong>
          Xác thực khuôn mặt <span style={{ color: 'red' }}>*</span>
        </AppText>
        <Button
          hidden={!!thumbnail}
          type="dashed"
          className={styles.camera_button}
          style={{ width: '109px', height: '109px', borderRadius: '50%' }}
          onClick={handleOpenModal}
        >
          <div style={{ textAlign: 'center' }}>
            <Image
              src={AuthenIcon.src}
              alt="Face authentication"
              width={20}
              height={20}
              preview={false}
            />
            <p style={{ marginTop: 8 }}>
              Xác thực
              <br />
              khuôn mặt
            </p>
          </div>
        </Button>
        <div className={styles.thumbnail} hidden={!thumbnail}>
          <Image
            src={thumbnail}
            width={'100%'}
            height={'100%'}
            alt=""
            style={{
              borderRadius: 12,
              minHeight: 108,
              objectFit: 'cover',
            }}
            preview={true}
          />
          <img
            src={DeleteIcon.src}
            alt=""
            width={28}
            height={28}
            onClick={() => handleDeleteCapture()}
            style={{
              position: 'absolute',
              top: -12,
              right: -12,
              cursor: 'pointer',
            }}
          />
        </div>
      </SpaceStyled>
    </Space>
  );
};

export default FaceAuthentication;

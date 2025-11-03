import { Col, Flex, Image, Row } from 'antd';
import { useEffect, useRef, useState } from 'react';

import AppParagraph from 'components/atoms/AppPharagraph';
import AppText from 'components/atoms/AppText';
import { AttachmentType } from 'shared/constants/AppVariables';

import styles from './style.module.scss';

const AccountAuthentication = ({ record }) => {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [frontCardId, setFrontCardId] = useState<any>('');
  const [backCardId, setBackCardId] = useState<string>('');
  const [faceImg, setFaceImg] = useState<string>('');
  const [video, setVideo] = useState<string>('');

  useEffect(() => {
    const fileAttachment = record?.fileAttachments ?? [];
    const frontCard = fileAttachment?.find(
      (item: any) => item?.type == AttachmentType.EMPLOYEE_ID_CARD_FRONT,
    )?.url;
    const backCard = fileAttachment?.find(
      (item: any) => item?.type == AttachmentType.EMPLOYEE_ID_CARD_BACK,
    )?.url;
    const faceImg = fileAttachment?.find(
      (item: any) => item?.type == AttachmentType.EMPLOYEE_FACE_IMAGE,
    )?.url;
    const video = fileAttachment?.find(
      (item: any) => item?.type == AttachmentType.EMPLOYEE_FACE_VIDEO,
    )?.url;

    setFrontCardId(frontCard);
    setBackCardId(backCard);
    setFaceImg(faceImg);
    setVideo(video);
  }, [record]);

  // Hàm xử lý chuyển sang fullscreen
  const handleFullscreen = () => {
    if (videoRef.current) {
      const video = videoRef.current;

      if (video.requestFullscreen) {
        video.requestFullscreen();
      } else if ((video as any).webkitRequestFullscreen) {
        // Safari
        (video as any).webkitRequestFullscreen();
      } else if ((video as any).msRequestFullscreen) {
        // IE/Edge
        (video as any).msRequestFullscreen();
      }
    }
  };
  return (
    <Row gutter={[0, 16]}>
      <Col xs={24}>
        <AppParagraph strong>Thông tin xác thực tài khoản</AppParagraph>
      </Col>
      <Col xs={24}>
        <Row gutter={[16, 16]} className={styles.employee_approval_card}>
          <Col xs={24} md={12}>
            <AppText>Ảnh CCCD</AppText>
            <Flex
              justify="space-between"
              gap={10}
              className={styles.image_wrap}
            >
              <Image src={frontCardId} alt="" className={styles.image} />
              <Image src={backCardId} alt="" className={styles.image} />
            </Flex>
          </Col>
          <Col xs={24} md={12}>
            <AppText>Ảnh khuôn mặt</AppText>
            <Flex
              justify="space-between"
              gap={10}
              className={styles.image_wrap}
            >
              <Image
                src={faceImg}
                width={164}
                height={122}
                alt=""
                className={styles.image}
              />
              {video && (
                <video
                  ref={videoRef}
                  onClick={handleFullscreen}
                  width={164}
                  height={122}
                  controls
                  style={{ borderRadius: 8 }}
                >
                  <source src={video} type="video/webm" />
                </video>
              )}
            </Flex>
          </Col>
        </Row>
      </Col>
    </Row>
  );
};

export default AccountAuthentication;

import React, { useRef, useState, useEffect } from 'react';
import Webcam from 'react-webcam';
import { message, Progress, Space } from 'antd';
import Image from 'next/image';

import AppParagraph from 'components/atoms/AppPharagraph';
import StartRecordIcon from 'assets/kyc/start-record.svg';
import StopRecordIcon from 'assets/kyc/stop-record.svg';
import { AppModalProps } from 'components/molecules/AppModalV3';
import AppText from 'components/atoms/AppText';

import styles from './index.module.scss';

type WebcamCaptureProps = {
  handleAfterCapture: (videoURL, videoBlob, imageSrc) => void;
  setModalProps: React.Dispatch<React.SetStateAction<AppModalProps>>;
};

export const TIME_RECORD = 10;

const WebcamCapture = (props: WebcamCaptureProps) => {
  const { handleAfterCapture, setModalProps } = props;
  const webcamRef = useRef(null);
  const mediaRecorderRef = useRef(null);

  const [imageSrc, setImageSrc] = useState('');
  const [recording, setRecording] = useState(false);
  const [timer, setTimer] = useState(0);

  const [devices, setDevices] = useState([]); // Danh sách thiết bị camera
  const [selectedDeviceId, setSelectedDeviceId] = useState(''); // ID của camera được chọn

  const timerRef = useRef(null);

  useEffect(() => {
    const getDevices = async () => {
      try {
        // Yêu cầu quyền truy cập camera
        await navigator.mediaDevices.getUserMedia({ video: true });

        // Lấy danh sách thiết bị
        const deviceList = await navigator.mediaDevices.enumerateDevices();
        const videoDevices = deviceList
          .filter((device) => device.kind === 'videoinput')
          .map((camera, index) => ({
            id: camera.deviceId,
            label: camera.label || `Camera ${index + 1}`,
            deviceId: camera.deviceId,
          }));

        setDevices(videoDevices);
        if (videoDevices.length > 0) {
          setSelectedDeviceId(videoDevices[0].deviceId);
        }
      } catch (error) {
        console.error('Lỗi khi truy cập camera:', error);
      }
    };

    getDevices();

    navigator.mediaDevices.addEventListener('devicechange', getDevices);

    // Cleanup
    return () => {
      navigator.mediaDevices.removeEventListener('devicechange', getDevices);
    };
  }, []);

  // Bắt đầu quay video
  const startRecording = () => {
    setRecording(true);
    setTimer(0); // Reset thời gian về 0
    timerRef.current = setInterval(() => {
      setTimer((prevTimer) => prevTimer + 1); // Tăng bộ đếm mỗi giây
    }, 1000);

    // Lấy video stream từ `webcamRef`
    const videoStream = webcamRef.current?.video?.srcObject;

    if (videoStream) {
      try {
        const mediaRecorder = new MediaRecorder(videoStream);
        mediaRecorderRef.current = mediaRecorder;

        const chunks = [];
        mediaRecorder.ondataavailable = (event) => {
          chunks.push(event.data);
        };

        mediaRecorder.onstop = () => {
          const blob = new Blob(chunks, { type: 'video/webm' });
          const videoURL = URL.createObjectURL(blob); // Hàm tạo video
          const image = webcamRef.current.getScreenshot(); // Hàm chụp ảnh
          setImageSrc(image);
          handleAfterCapture(videoURL, blob, image);
          setModalProps((pre) => ({ ...pre, disabled: false }));
        };

        mediaRecorder.start();
      } catch (error) {
        console.error('Lỗi khi khởi tạo MediaRecorder:', error);
      }
    } else {
      console.warn('Không có stream video để quay!');
    }
  };

  // Dừng quay video
  const stopRecording = () => {
    setRecording(false); // Cập nhật trạng thái
    clearInterval(timerRef.current); // Dừng bộ đếm thời gian
    if (mediaRecorderRef.current) {
      mediaRecorderRef.current.stop(); // Dừng MediaRecorder
      mediaRecorderRef.current = null; // Đặt lại tham chiếu
    } else {
      console.warn('MediaRecorder không hoạt động!');
    }
  };

  useEffect(() => {
    if (timer === TIME_RECORD || timer > TIME_RECORD) {
      stopRecording();
      setTimer(0);
      message.success('Quay video xác thực thành công');
    }
  }, [timer]);

  return (
    <Space direction="vertical" style={{ width: '100%' }} size={16}>
      {/* Vùng hiển thị camera */}
      <div className={styles.webcam_container}>
        <div
          style={{ width: '100%', height: '100%', position: 'relative' }}
          hidden={!selectedDeviceId}
        >
          <Webcam
            audio={true}
            ref={webcamRef}
            screenshotFormat="image/jpeg"
            style={{
              width: '100%',
              height: '100%',
              borderRadius: 8,
            }}
            videoConstraints={{ deviceId: selectedDeviceId }}
          />

          <div className={styles.capture_image}>
            <Image
              onClick={recording ? stopRecording : startRecording}
              src={recording ? StopRecordIcon.src : StartRecordIcon.src}
              alt="Captured"
              width={40}
              height={40}
            />
          </div>
          <span
            className={styles.timer}
            style={{
              background: recording ? '#f00' : 'none',
            }}
          >{`00:00:${timer < 10 ? `0${timer}` : timer}`}</span>
          <Progress
            percent={(timer / TIME_RECORD) * 100}
            showInfo={false}
            style={{
              position: 'absolute',
              bottom: -6,
              left: 0,
              padding: '0 8px',
            }}
            strokeLinecap="butt"
          />
        </div>
        <AppParagraph
          hidden={!!selectedDeviceId}
          style={{
            position: 'absolute',
            top: '50%',
            left: '50%',
            transform: 'translate(-50%, -50%)',
            color: '#999',
            width: '100%',
            textAlign: 'center',
          }}
        >
          Không tìm thấy thiết bị ghi hình
        </AppParagraph>
      </div>
      <AppParagraph
        style={{ marginLeft: 8, marginTop: 0, textAlign: 'center' }}
      >
        {recording
          ? 'Đang xác thực, vui lòng giữ yên trong giây lát.'
          : imageSrc
            ? 'Ghi hình hoàn tất'
            : 'Đưa mặt của bạn vào khung hình và nhấn chụp.'}
      </AppParagraph>
    </Space>
  );
};

export default WebcamCapture;

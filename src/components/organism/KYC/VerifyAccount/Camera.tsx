import { Button, Flex } from 'antd';
import React, { useEffect, useRef } from 'react';
import Webcam from 'react-webcam';

import AppButton from 'components/atoms/AppButton';

const videoConstraints = {
  width: 540,
  facingMode: 'environment',
};

const Camera = ({}) => {
  const webcamRef = useRef(null);
  const [url, setUrl] = React.useState(null);

  const capturePhoto = React.useCallback(async () => {
    const imageSrc = webcamRef.current.getScreenshot();
    setUrl(imageSrc);
  }, [webcamRef]);

  const onUserMedia = (e) => {
    console.log(e);
  };

  return (
    <Flex style={{ flexDirection: 'column' }} align="center" gap={12}>
      <Webcam
        style={{
          height: 300,
          border: '1px solid black',
          width: 540,
          borderRadius: 8,
        }}
        ref={webcamRef}
        audio={true}
        screenshotFormat="image/jpeg"
        videoConstraints={videoConstraints}
        onUserMedia={onUserMedia}
      />

      <Flex gap="12px" justify="center">
        <AppButton onClick={() => setUrl(null)}>Refresh</AppButton>
        <AppButton type="primary" onClick={capturePhoto}>
          Capture
        </AppButton>
      </Flex>

      {url && (
        <div>
          <img src={url} alt="Screenshot" />
        </div>
      )}
    </Flex>
  );
};

export default Camera;

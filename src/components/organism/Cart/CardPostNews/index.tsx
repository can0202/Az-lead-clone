import { Col, Flex, Image, Row, Statistic } from 'antd';
import { useEffect, useState } from 'react';
import { useDispatch } from 'react-redux';

import IntlMessages from '@crema/utility/IntlMessages';
import AppButton from 'components/atoms/AppButton';
import AppText from 'components/atoms/AppText';
import { onGenerateQRCode } from 'redux/actions/QRCode';
import LogoImg from 'assets/logo/logo_prohouzing.svg';
import ReloadIcon from 'assets/icon/reload.svg';
import AppLoader from '@crema/components/AppLoader';

type PropsTypes = {
  record: any;
};
const CartdPostNews = (props: PropsTypes) => {
  const { record } = props;
  const { Countdown } = Statistic;
  const dispatch = useDispatch();
  const [qrStatus, setQrStatus] = useState<any>('loading');
  const [qrCodeUrl, setQrCodeUrl] = useState(null);
  const [qrCode, setQrCode] = useState(null);
  const [deadline, setDeadline] = useState(0);
  const [loading, setLoading] = useState(false);

  const fetchQRCode = async () => {
    if (!record) return;
    setLoading(true);
    setQrStatus('loading');
    const reqParams = {
      code: record.code,
      type: '1',
    };
    const res: any = await dispatch(onGenerateQRCode(reqParams));
    const qrcode = res?.qrcode;
    const duration = res?.duration ?? 30;
    const deadline = Date.now() + 1000 * 60 * Number(duration);
    setQrCode(qrcode);
    setQrCodeUrl(res?.qrcode?.url);
    setDeadline(deadline);
    setQrStatus('active');
    setLoading(false);
  };

  const handleDownloadQRCode = async (qrCodeUrl: string, fileName: string) => {
    if (!qrCodeUrl) return;
    const res = await fetch(qrCodeUrl);
    const blob = await res.blob();
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = fileName;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };
  useEffect(() => {
    fetchQRCode();
  }, [record]);

  const renderer = ({ total, hours, minutes, seconds }) => {
    if (total) {
      // Render a countdown
      return (
        <span style={{ color: 'red' }}>
          {hours}:{minutes}:{seconds}
        </span>
      );
    }
  };

  const handleFinishCountdown = () => {
    setQrStatus('expired');
  };

  const handleRefreshQRCode = async () => {
    fetchQRCode();
  };

  if (loading) return <AppLoader />;
  return (
    <Row
      justify="center"
      align="middle"
      gutter={[8, 12]}
      style={{ textAlign: 'center' }}
    >
      <Col>
        <Image src={LogoImg.src} width={112} height={40} preview={false} />
      </Col>
      <Col
        xs={24}
        style={{
          display: 'flex',
          justifyContent: 'center',
          alignItems: 'center',
        }}
      >
        <Flex
          style={{
            display: 'flex',
            justifyContent: 'center',
            alignItems: 'center',
            position: 'relative',

            border: '1px solid #BDBDBD',
            width: 162,
            height: 162,
            borderRadius: '8px',
          }}
        >
          <Image
            alt=""
            loading="lazy"
            src={qrCodeUrl}
            preview={qrStatus == 'active'}
            width={160}
            height={160}
            style={{
              opacity: qrStatus == 'active' ? 1 : 0.05,
              border: 'none',
              borderRadius: '8px',
            }}
          />
          {qrStatus === 'expired' && (
            <p
              style={{
                position: 'absolute',
                color: '#F91111',
                fontWeight: '500',
              }}
            >
              <div>
                <Image
                  alt=""
                  src={ReloadIcon.src}
                  preview={false}
                  onClick={handleRefreshQRCode}
                  style={{
                    cursor: 'pointer',
                  }}
                />
              </div>
              Mã QR hết hạn
            </p>
          )}
        </Flex>
      </Col>
      <Col xs={24}>
        <AppText>
          Vui lòng dùng ứng dụng{' '}
          <AppText style={{ fontWeight: '700' }}>VARs Connect</AppText> để quét
          mã QR
        </AppText>
      </Col>
      <Col xs={24}>
        <Countdown
          value={deadline}
          format="mm:ss"
          onFinish={handleFinishCountdown}
        />
      </Col>
      <Col xs={12}>
        <AppButton
          type="primary"
          disabled={qrStatus !== 'active'}
          onClick={() => {
            const fileName = qrCode?.fileName;
            handleDownloadQRCode(qrCode?.url, fileName);
          }}
        >
          <IntlMessages id="common.download" />
          <svg
            width="21"
            height="20"
            viewBox="0 0 21 20"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              d="M3 12.5C3 14.857 3 16.0355 3.73223 16.7678C4.46447 17.5 5.64298 17.5 8 17.5H13C15.357 17.5 16.5355 17.5 17.2678 16.7678C18 16.0355 18 14.857 18 12.5"
              stroke="#FEFEFE"
              stroke-width="1.5"
              stroke-linecap="round"
              stroke-linejoin="round"
            />
            <path
              d="M10.5001 2.50004V13.3334M10.5001 13.3334L13.8334 9.68754M10.5001 13.3334L7.16675 9.68754"
              stroke="#FEFEFE"
              stroke-width="1.5"
              stroke-linecap="round"
              stroke-linejoin="round"
            />
          </svg>
        </AppButton>
      </Col>
    </Row>
  );
};

export default CartdPostNews;

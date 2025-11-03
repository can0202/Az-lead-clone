import { Avatar, Col, Row, Tooltip } from 'antd';
import { memo, useCallback, useEffect, useState } from 'react';
import { useDispatch } from 'react-redux';
import { useIntl } from 'react-intl';
import Image from 'next/image';

import { onGetCurrentUser } from 'redux/actions/Auth';
import EmptyAvatar from 'assets/profile/empty-avatar.svg';
import RowDisplay from 'components/molecules/RowDisplay';
import AppParagraph from 'components/atoms/AppPharagraph';
import AppLoader from '@crema/components/AppLoader';
import AppText from 'components/atoms/AppText';
import { onVerifyEmail } from 'redux/actions/Email';
import AppModalV3, { AppModalProps } from 'components/molecules/AppModalV3';
import CheckIcon from 'assets/email-verify/check.svg';
import InfoIcon from 'assets/icon/info.svg';
import AppInlineText from 'components/atoms/AppInlineText';
import { onUpdateEmail } from 'redux/actions/Employees';

import { EMAIL_STATUS } from './type';

const AccountInfomation = () => {
  const { messages } = useIntl();
  const dispatch = useDispatch();
  const [modalProps, setModalProps] = useState<AppModalProps>({});
  const [emailText, setEmailText] = useState<string>('');
  const [loading, setLoading] = useState(false);
  const [currentUser, setCurrentUser] = useState(null);
  const fetchUserInfo = useCallback(async (loading = true) => {
    if (loading) setLoading(true);
    const res: any = await dispatch(onGetCurrentUser());
    setEmailText(res?.email || '');
    setCurrentUser(res);
    setLoading(false);
  }, []);
  useEffect(() => {
    fetchUserInfo(true);
  }, []);

  const handleVerifyEmail = async () => {
    const res: any = await onVerifyEmail();
    if (res) {
      setModalProps({
        open: true,
        title: messages['common.notifications'] as string,
        children: (
          <AppText>
            {`Một email xác thực đã được gửi đến địa chỉ ${currentUser?.email}.
            Vui lòng kiểm tra và xác thực thông tin.`}
          </AppText>
        ),
        onOk: () => setModalProps((prev) => ({ ...prev, open: false })),
        onClosable: () => setModalProps((prev) => ({ ...prev, open: false })),
        okText: messages['common.close'] as string,
      });
    }
    fetchUserInfo(false);
  };

  const handleChangeEmail = async (text: string) => {
    if (currentUser?.email === text) return false;
    const res: any = await dispatch(onUpdateEmail(text));
    if (res) {
      setModalProps({
        open: true,
        title: messages['common.notifications'] as string,
        children: (
          <AppText>
            {`Một email xác thực đã được gửi đến địa chỉ ${text}.
            Vui lòng kiểm tra và xác thực thông tin.`}
          </AppText>
        ),
        onOk: () => setModalProps((prev) => ({ ...prev, open: false })),
        onClosable: () => setModalProps((prev) => ({ ...prev, open: false })),
        okText: messages['common.close'] as string,
      });
      dispatch(onGetCurrentUser());
    }
    return res;
  };

  return (
    <Row
      gutter={[16, 16]}
      align={'middle'}
      justify={'center'}
      style={{ textAlign: 'center' }}
    >
      <AppModalV3 {...modalProps} />
      {loading ? (
        <AppLoader />
      ) : (
        <>
          <Col xs={24}>
            <Avatar
              src={currentUser?.avatar ?? EmptyAvatar.src}
              size={80}
              style={{ borderRadius: '50%', border: '1px solid #f0f0f0' }}
            />
          </Col>

          <Col xs={24}>
            <AppParagraph strong style={{ textAlign: 'center' }}>
              {currentUser?.name}
            </AppParagraph>
          </Col>
          {currentUser?.emailStatus?.code !== EMAIL_STATUS.NOT_USE && (
            <Col
              xs={24}
              style={{
                marginTop: '-8px',
              }}
            >
              {currentUser?.emailStatus?.code === EMAIL_STATUS.NOT_VERIFIED ? (
                <a
                  onClick={handleVerifyEmail}
                  style={{ textDecoration: 'underline #007bff' }}
                >
                  Gửi lại xác thực email
                </a>
              ) : (
                <>
                  <a style={{ color: '#119335' }}>Đã xác thực email</a>
                  <img
                    src={CheckIcon.src}
                    alt="check"
                    style={{ marginLeft: '4px' }}
                  />
                </>
              )}
            </Col>
          )}

          <Col xs={24}>
            <RowDisplay
              labelId="common.workspace"
              valueId={currentUser?.currentLoginWorkSpaces?.department?.name}
            />
          </Col>
          <Col xs={24}>
            <RowDisplay
              labelId="common.roles"
              valueId={currentUser?.currentLoginWorkSpaces?.position?.name}
            />
          </Col>
          <Col xs={24}>
            <RowDisplay labelId="common.phone" valueId={currentUser?.phone} />
          </Col>
          <Col xs={24}>
            <Row gutter={[8, 8]} align={'middle'} justify={'space-between'}>
              <Col>
                <AppText>Email</AppText>
                {currentUser?.emailStatus?.code ==
                  EMAIL_STATUS.NOT_VERIFIED && (
                  <Tooltip
                    title={
                      'Email chưa được xác thực. Vui lòng xác thực email để nhận các thông báo từ hệ thống.'
                    }
                  >
                    <Image
                      src={InfoIcon}
                      alt="info"
                      style={{
                        cursor: 'pointer',
                        width: '18px',
                        marginLeft: '4px',
                      }}
                    />
                  </Tooltip>
                )}
              </Col>
              <Col>
                <AppInlineText
                  values={emailText}
                  setValues={setEmailText}
                  handleSave={handleChangeEmail}
                />
              </Col>
            </Row>
          </Col>
        </>
      )}
    </Row>
  );
};
export default memo(AccountInfomation);

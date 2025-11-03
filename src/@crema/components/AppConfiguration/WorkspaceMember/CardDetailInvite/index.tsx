import { Avatar, Checkbox, Col, Form, Image, Row } from 'antd';
import React, { useEffect } from 'react';
import EmptyAvatar from 'assets/profile/empty-avatar.svg';
import inviteImage from 'assets/image/inviteImage.svg';
import notiInvite from 'assets/icon/notiInvite_pro.svg';
// import notiInvite from 'assets/icon/notiInvite.svg';
import { useSelector } from 'react-redux';
import { AppState } from 'redux/store';
import AppForm from 'components/atoms/AppForm';
import AppFormItem from 'components/atoms/AppFormItem';
import AppButton from 'components/atoms/AppButton';

type PropsType = {
  itemDetail: any;
  isHasDetail: boolean;
  handleSubmitInvite: (key: any) => void;
  handleCancelInvite: (key: any) => void;
  dataCooperatedDetail: any;
};

const CardDetailInvite = (props: PropsType) => {
  const {
    itemDetail,
    isHasDetail,
    handleSubmitInvite,
    handleCancelInvite,
    dataCooperatedDetail,
  } = props;
  const [form] = Form.useForm();
  const { currentUser } = useSelector<AppState, AppState['auth']>(
    ({ auth }) => auth,
  );
  const [disabled, setDisabled] = React.useState(false);

  useEffect(() => {
    if (dataCooperatedDetail) {
      const status = dataCooperatedDetail?.status?.code;
      if (status === '2') {
        setDisabled(false);
      } else {
        setDisabled(true);
      }
    }
  }, [dataCooperatedDetail]);

  return (
    <AppForm form={form}>
      <Row gutter={[0, 16]}>
        {isHasDetail ? (
          <>
            <Col xs={24}>
              <Row gutter={[0, 8]}>
                <Col xs={24}>
                  <p className="desc">
                    Xin chào <b>{currentUser?.name || currentUser?.userName}</b>
                    ,
                  </p>
                </Col>
                <Col xs={24}>
                  <p className="desc">
                    <b>{itemDetail?.name}</b> đã mời bạn trở thành tài khoản
                    nhân viên.
                  </p>
                </Col>
              </Row>
            </Col>
          </>
        ) : (
          <Col xs={24} style={{ textAlign: 'center' }}>
            <Image src={inviteImage.src} preview={false} alt="" />
          </Col>
        )}

        <Col xs={24}>
          <div className="info">
            {isHasDetail ? (
              <Row gutter={[0, 12]}>
                <Col xs={24}>
                  <Avatar
                    size={96}
                    shape="circle"
                    src={itemDetail?.avatar || EmptyAvatar.src}
                  />
                </Col>
                <Col xs={24}>
                  <h5>{itemDetail?.name}</h5>
                </Col>
                <Col xs={24}>
                  <ul>
                    <li>
                      <span>Số điện thoại</span>{' '}
                      <label>{itemDetail?.phone || '-'}</label>
                    </li>
                    <li>
                      <span>Email</span>{' '}
                      <label>{itemDetail?.email || '-'}</label>
                    </li>
                  </ul>
                </Col>
              </Row>
            ) : (
              <Row gutter={[0, 12]}>
                <Col xs={24} style={{ textAlign: 'left' }}>
                  <h4>
                    <Image src={notiInvite.src} preview={false} alt="" />{' '}
                    <span>Hướng dẫn tham gia doanh nghiệp</span>
                  </h4>
                </Col>
                <Col xs={24}>
                  <ul className="list_text">
                    <li>
                      Chọn doanh nghiệp muốn xác nhận trở thành thành viên
                    </li>
                    <li>Xem thông tin doanh nghiệp</li>
                    <li>Đồng ý điều khoản sử dụng tài khoản nhân viên </li>
                  </ul>
                </Col>
              </Row>
            )}
          </div>
        </Col>
        {isHasDetail && (
          <Col xs={24}>
            <AppFormItem name={'checkbox'}>
              <Checkbox
                checked={disabled}
                onChange={(e) => setDisabled(e.target.checked)}
                style={{ textAlign: 'left' }}
              >
                Tôi xác nhận đã đọc và đồng ý với điều khoản của{' '}
                <a href="#">Quy định sử dụng tài khoản nhân viên</a>.
              </Checkbox>
            </AppFormItem>
          </Col>
        )}
        {isHasDetail && (
          <Col xs={24}>
            <Row gutter={[8, 0]} justify={'end'}>
              <Col>
                <AppButton
                  type="default"
                  onClick={() => handleCancelInvite(itemDetail)}
                >
                  Từ chối
                </AppButton>
              </Col>
              <Col>
                <AppButton
                  type="primary"
                  disabled={!disabled}
                  onClick={() => handleSubmitInvite(itemDetail)}
                >
                  Đồng ý
                </AppButton>
              </Col>
            </Row>
          </Col>
        )}
      </Row>
    </AppForm>
  );
};

export default CardDetailInvite;

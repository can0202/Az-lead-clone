import { Avatar, Col, Image, Row, Tooltip, Upload } from 'antd';
import React from 'react';
import infoCircle from 'assets/icon/InfoCircle.svg';
import checkCircle from 'assets/icon/CheckCircle.svg';
import tooltipIcon from 'assets/icon/tooltipIcon.svg';
import '../styles.scss';
import AppForm from 'components/atoms/AppForm';
import AppFormItem from 'components/atoms/AppFormItem';
import AppInput from 'components/atoms/AppInput';
import AppButton from 'components/atoms/AppButton';
import useFormMessage from '@crema/utility/hooks/useFormMessage';
import { useIntl } from 'react-intl';
import AppSelect from 'components/atoms/AppSelect';
import AppAvatar from 'components/atoms/AppAvatar';

type PropTypes = {
  form: any;
  avatar?: string;
  user: any;
  handleOpenOTP: (e: any) => void;
  handleVerifyEmail: (e: any) => void;
};

const Employees = (props: PropTypes) => {
  const { form, avatar, user, handleOpenOTP, handleVerifyEmail } = props;
  const { formatRequiredLabelId: frl, formatRequiredMessageId: frm } =
    useFormMessage();
  const { messages } = useIntl();
  const name = user?.currentLoginShop?.name;
  const position = user?.currentLoginWorkSpaces?.position;

  return (
    <div className="personal config_modal_content">
      <Row gutter={[0, 24]}>
        <Col xs={24}>
          <div className="upload__avatar">
            <div className="avatar">
              <AppAvatar
                avatar={avatar}
                width={96}
                height={96}
                name={user?.name}
              />
            </div>
            <div className="desc">
              <h4 className="desc__name">{user?.name}</h4>
              <div className="desc__position">
                <Row>
                  <Col xs={24} md={12}>
                    <span>Workspace đang thao tác</span>
                    <label>{name}</label>
                  </Col>
                  <Col xs={24} md={12}>
                    <span>Vai trò</span>
                    <label>{position?.name}</label>
                  </Col>
                </Row>
              </div>
            </div>
          </div>
        </Col>
        <Col xs={24}>
          <AppForm form={form}>
            <Row gutter={[12, 12]}>
              <Col xs={24} md={8}>
                <AppFormItem
                  name="nameEmployee"
                  label={frl('common.fullName')}
                  rules={[{ required: true, message: frm('common.fullName') }]}
                  tooltip={{
                    title:
                      'Họ và tên của nhân sự sẽ hiển thị trong quá trình bạn hoạt động trong workspace.',
                    icon: <img src={tooltipIcon.src} alt="" />,
                  }}
                >
                  <AppInput
                    type="text"
                    placeholder={messages['common.fullNameHint'] as string}
                    maxLength={255}
                    disabled
                  />
                </AppFormItem>
              </Col>
              <Col xs={24} md={8}>
                <AppFormItem
                  name="phoneEmployee"
                  label={
                    <Row
                      align={'middle'}
                      justify={'space-between'}
                      style={{ width: '100%' }}
                    >
                      <Col>{messages['common.phone'] as string}</Col>
                      {!user?.isVerifyPhone && user?.phone && (
                        <Col>
                          <AppButton
                            type="link"
                            size="small"
                            onClick={() => handleOpenOTP('phone')}
                          >
                            Xác minh SĐT
                          </AppButton>
                        </Col>
                      )}
                    </Row>
                  }
                >
                  <AppInput
                    disabled
                    type="text"
                    placeholder={messages['common.phoneHint'] as string}
                    maxLength={15}
                    suffix={
                      user?.phone ? (
                        user?.isVerifyPhone ? (
                          <img src={checkCircle.src} alt="" />
                        ) : (
                          <Tooltip
                            title={
                              'Số điện thoại chưa được xác thực. Vui lòng xác thực số điện thoại để nhận các thông tin từ hệ thống.'
                            }
                          >
                            <img src={infoCircle.src} alt="" />
                          </Tooltip>
                        )
                      ) : (
                        ''
                      )
                    }
                  />
                </AppFormItem>
              </Col>
              <Col xs={24} md={8}>
                <AppFormItem
                  name="emailEmployee"
                  label={
                    <Row
                      align={'middle'}
                      justify={'space-between'}
                      style={{ width: '100%' }}
                    >
                      <Col>{messages['common.email'] as string}</Col>
                      {!user?.isVerifiedEmail && user?.email && (
                        <Col>
                          <AppButton
                            type="link"
                            size="small"
                            onClick={() => handleOpenOTP('email')}
                          >
                            Xác minh email
                          </AppButton>
                        </Col>
                      )}
                    </Row>
                  }
                >
                  <AppInput
                    disabled
                    type="text"
                    placeholder={messages['common.emailHint'] as string}
                    suffix={
                      user?.email ? (
                        user?.isVerifiedEmail ? (
                          <img src={checkCircle.src} alt="" />
                        ) : (
                          <Tooltip
                            title={
                              'Email chưa được xác thực. Vui lòng xác thực email để nhận các thông tin từ hệ thống.'
                            }
                          >
                            <img src={infoCircle.src} alt="" />
                          </Tooltip>
                        )
                      ) : (
                        ''
                      )
                    }
                  />
                </AppFormItem>
              </Col>
              <Col xs={24} md={8}>
                <AppFormItem name={'province'} label={'Tỉnh/Thành phố'}>
                  <AppSelect placeholder="Chọn Tỉnh/Thành phố" disabled />
                </AppFormItem>
              </Col>
              <Col xs={24} md={8}>
                <AppFormItem name={'district'} label={'Quận/huyện'}>
                  <AppSelect placeholder="Chọn Quận/huyện" disabled />
                </AppFormItem>
              </Col>
              <Col xs={24} md={8}>
                <AppFormItem name={'wards'} label={'Phường/xã'}>
                  <AppSelect placeholder="Chọn Phường/xã" disabled />
                </AppFormItem>
              </Col>

              <Col xs={24} md={8}>
                <AppFormItem
                  name={'street'}
                  label={messages['common.streetFull'] as string}
                >
                  <AppInput
                    type="text"
                    placeholder={messages['common.streetFullHint'] as string}
                    maxLength={255}
                    disabled
                  />
                </AppFormItem>
              </Col>
            </Row>
          </AppForm>
        </Col>
      </Row>
    </div>
  );
};

export default Employees;

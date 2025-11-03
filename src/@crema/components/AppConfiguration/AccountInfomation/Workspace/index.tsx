import { Avatar, Col, Image, Row, Tooltip, Upload } from 'antd';
import ImgCrop from 'antd-img-crop';
import React from 'react';
import EmptyAvatar from 'assets/profile/empty-avatar.svg';
import camera from 'assets/icon/Camera.svg';
import infoCircle from 'assets/icon/InfoCircle.svg';
import checkCircle from 'assets/icon/CheckCircle.svg';
import tooltipIcon from 'assets/icon/tooltipIcon.svg';
import '../styles.scss';
import AppForm from 'components/atoms/AppForm';
import AppFormItem from 'components/atoms/AppFormItem';
import AppInput from 'components/atoms/AppInput';
import AppButton from 'components/atoms/AppButton';
import Validators from 'shared/validators';
import useFormMessage from '@crema/utility/hooks/useFormMessage';
import { useIntl } from 'react-intl';
import { useDispatch } from 'react-redux';
import { onVerifyOTP } from 'redux/actions/Auth';
import { SHOW_MESSAGE } from 'types/actions/Common.action';
import deleteIcon from 'assets/icon/deleteIcon.svg';
import AppAvatar from 'components/atoms/AppAvatar';
import AppUploadAvatar from 'components/molecules/AppUploadAvatar';

type PropTypes = {
  form: any;
  avatar?: string;
  handleUpdateAvatarWorkspace: (item: any) => void;
  beforeUpload: (file: File) => void;
  handleFieldsChange: (e: any) => void;
  user: any;
  handleOpenOTP: (e: any) => void;
  handleVerifyEmail: (e: any) => void;
  handleDeleteAvatar: () => void;
};

const Workspace = (props: PropTypes) => {
  const {
    form,
    avatar,
    handleUpdateAvatarWorkspace,
    beforeUpload,
    handleFieldsChange,
    user,
    handleOpenOTP,
    handleVerifyEmail,
    handleDeleteAvatar,
  } = props;
  const { formatRequiredLabelId: frl, formatRequiredMessageId: frm } =
    useFormMessage();
  const { messages } = useIntl();
  const dispatch = useDispatch();

  return (
    <div className="personal config_modal_content">
      <Row gutter={[0, 24]}>
        <Col xs={24}>
          <AppUploadAvatar
            avatar={avatar}
            onUploadAvatar={handleUpdateAvatarWorkspace}
            onDeleteAvatar={handleDeleteAvatar}
            isShowDelete={true}
            name={user?.currentLoginShop?.name}
          />
        </Col>
        <Col xs={24}>
          <AppForm form={form} onFieldsChange={handleFieldsChange}>
            <Row gutter={[16, 8]}>
              <Col xs={24} md={8}>
                <AppFormItem
                  name="nameWorkspace"
                  label={frl('common.nameWorkspace')}
                  rules={[
                    { required: true, message: frm('common.nameWorkspace') },
                  ]}
                  tooltip={{
                    title:
                      'Workspace là nơi dành riêng cho tổ chức hoặc nhóm thành viên làm việc cùng nhau.',
                    icon: <img src={tooltipIcon.src} alt="" />,
                  }}
                >
                  <AppInput
                    type="text"
                    placeholder={messages['common.nameWorkSpaceHint'] as string}
                    maxLength={255}
                  />
                </AppFormItem>
              </Col>
              <Col xs={24} md={8}>
                <AppFormItem
                  name="phoneWorkspace"
                  label={
                    <Row
                      align={'middle'}
                      justify={'space-between'}
                      style={{ width: '100%' }}
                    >
                      <Col>{messages['common.phone'] as string}</Col>
                      {!user?.currentLoginShop?.isVerifyPhone &&
                        user?.currentLoginShop?.phone && (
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
                  rules={[
                    {
                      validator: (_, value) => {
                        return Validators.PhoneNumber(value);
                      },
                      message:
                        'Số điện thoại không hợp lệ. Vui lòng kiểm tra lại.',
                    },
                  ]}
                  normalize={(value) => value.trim()}
                >
                  <AppInput
                    allowClear
                    type="text"
                    placeholder={messages['common.phoneHint'] as string}
                    maxLength={15}
                    suffix={
                      user?.currentLoginShop?.phone ? (
                        user?.currentLoginShop?.isVerifyPhone ? (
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
                  name="emailWorkspace"
                  label={
                    <Row
                      align={'middle'}
                      justify={'space-between'}
                      style={{ width: '100%' }}
                    >
                      <Col>{messages['common.email'] as string}</Col>
                      {!user?.currentLoginShop?.isVerifiedEmail &&
                        user?.currentLoginShop?.email && (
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
                  rules={[
                    {
                      validator: (_, value) => Validators.validateEmail(value),
                      message:
                        'Địa chỉ email không hợp lệ. Vui lòng kiểm tra lại.',
                    },
                  ]}
                >
                  <AppInput
                    type="text"
                    maxLength={100}
                    placeholder={messages['common.emailHint'] as string}
                    suffix={
                      user?.currentLoginShop?.email ? (
                        user?.currentLoginShop?.isVerifiedEmail ? (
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
                    onInput={(e: React.ChangeEvent<HTMLInputElement>) => {
                      e.target.value = e.target.value.trimStart();
                    }}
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

export default Workspace;

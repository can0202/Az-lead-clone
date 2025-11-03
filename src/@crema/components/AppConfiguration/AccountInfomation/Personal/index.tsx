import { Avatar, Col, Image, Row, Tooltip, Upload } from 'antd';
import ImgCrop from 'antd-img-crop';
import React, { useState } from 'react';

import EmptyAvatar from 'assets/profile/empty-avatar.svg';
import camera from 'assets/icon/Camera.svg';
import infoCircle from 'assets/icon/InfoCircle.svg';
import checkCircle from 'assets/icon/CheckCircle.svg';
import deleteIcon from 'assets/icon/deleteIcon.svg';
import '../styles.scss';
import AppForm from 'components/atoms/AppForm';
import AppFormItem from 'components/atoms/AppFormItem';
import useFormMessage from '@crema/utility/hooks/useFormMessage';
import AppInput from 'components/atoms/AppInput';
import { useIntl } from 'react-intl';
import Validators from 'shared/validators';
import AppButton from 'components/atoms/AppButton';
import AppAvatar from 'components/atoms/AppAvatar';
import AppUploadAvatar from 'components/molecules/AppUploadAvatar';

type PropTypes = {
  form: any;
  avatar?: string;
  handleUpdateAvatarUser: (item: any) => void;
  beforeUpload: (file: File) => void;
  handleFieldsChange: (e: any) => void;
  user: any;
  handleOpenOTP: (e: any) => void;
  handleDeleteAvatar: () => void;
};

const Personal = (props: PropTypes) => {
  const {
    form,
    avatar,
    handleUpdateAvatarUser,
    beforeUpload,
    handleFieldsChange,
    user,
    handleOpenOTP,
    handleDeleteAvatar,
  } = props;
  const { formatRequiredLabelId: frl, formatRequiredMessageId: frm } =
    useFormMessage();
  const { messages } = useIntl();

  return (
    <div className="personal config_modal_content">
      <Row gutter={[0, 24]}>
        <Col xs={24}>
          <AppUploadAvatar
            avatar={avatar}
            onUploadAvatar={handleUpdateAvatarUser}
            onDeleteAvatar={handleDeleteAvatar}
            isShowDelete={true}
            name={user?.currentLoginUser?.name}
          />
        </Col>
        <Col xs={24}>
          <AppForm form={form} onFieldsChange={handleFieldsChange}>
            <Row gutter={[16, 8]}>
              <Col xs={24} md={8}>
                <AppFormItem
                  name="loginUser"
                  label={frl('common.username')}
                  rules={[{ required: true, message: frm('common.fullName') }]}
                >
                  <AppInput
                    disabled
                    type="text"
                    placeholder={messages['common.fullNameHint'] as string}
                    maxLength={255}
                  />
                </AppFormItem>
              </Col>
              <Col xs={24} md={8}>
                <AppFormItem
                  name="nameUser"
                  label={frl('common.fullName')}
                  rules={[{ required: true, message: frm('common.fullName') }]}
                >
                  <AppInput
                    allowClear
                    type="text"
                    placeholder={messages['common.fullNameHint'] as string}
                    maxLength={255}
                  />
                </AppFormItem>
              </Col>
              <Col xs={24} md={8}>
                <AppFormItem
                  name="phoneUser"
                  label={
                    <Row
                      align={'middle'}
                      justify={'space-between'}
                      style={{ width: '100%' }}
                    >
                      <Col>{messages['common.phone'] as string}</Col>
                      {!user?.currentLoginUser?.isVerifyPhone &&
                        user?.currentLoginUser?.phone && (
                          <Col>
                            <AppButton
                              type="link"
                              size="small"
                              onClick={handleOpenOTP}
                            >
                              Xác minh SĐT
                            </AppButton>
                          </Col>
                        )}
                    </Row>
                  }
                  rules={[
                    {
                      validator: (_, v) => Validators.PhoneNumber(v),
                      message: messages['validator.phone'] as string,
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
                      user?.currentLoginUser?.phone ? (
                        user?.currentLoginUser?.isVerifyPhone ? (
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
            </Row>
            {user?.isOwnerShop && (
              <>
                <AppFormItem name="nameWorkspace">
                  <AppInput type="text" hidden />
                </AppFormItem>
                <AppFormItem name="phoneWorkspace">
                  <AppInput type="text" hidden />
                </AppFormItem>
                <AppFormItem name="emailWorkspace">
                  <AppInput type="text" hidden />
                </AppFormItem>
              </>
            )}
          </AppForm>
        </Col>
      </Row>
    </div>
  );
};

export default Personal;

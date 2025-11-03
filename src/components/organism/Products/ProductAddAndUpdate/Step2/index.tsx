import { useIntl } from 'react-intl';
import { App, Col, Form, FormInstance, Row } from 'antd';
import styled from 'styled-components';

import AppInput from 'components/atoms/AppInput';
import AppFormItem from 'components/atoms/AppFormItem';
import AppForm from 'components/atoms/AppForm';
import Validators from 'shared/validators';
import IntlMessages from '@crema/utility/IntlMessages';
import AppDropZones from 'components/molecules/AppDropZones';
import AppParagraph from 'components/atoms/AppPharagraph';
import AppText from 'components/atoms/AppText';
import { AppModalProps } from 'components/molecules/AppModalV3';

import useStep2 from './useStep2';
import styles from './style.module.scss';
export const TextParagraph = styled.p`
  margin: 0;
  color: #5e6368;
  font-weight: 400;
  font-size: 14px;
`;
type PropsTypes = {
  info: any;
  form: FormInstance;
  current: number;
  handleSetFormData: (dataItems: Array<{ key: string; value: any }>) => void;
  handleChangeModalProps: (value: AppModalProps) => void;
};

const Step2 = (props: PropsTypes) => {
  const { messages } = useIntl();
  const { info, form, current, handleSetFormData, handleChangeModalProps } =
    props;
  const {
    inventoryImages,
    setInventoryImages,
    handleChangeFormData,
    handleAfterChange,
  } = useStep2(info, form, current, handleSetFormData, handleChangeModalProps);
  return (
    <div>
      <AppForm
        form={form}
        onFieldsChange={handleChangeFormData}
        preserve={false}
      >
        <Row gutter={[10, 10]} className={styles.app_step_2}>
          <Col span={24}>
            <AppText className="sm_title">
              {messages['common.image'] as string}
            </AppText>
          </Col>
          {/* <Col xs={24} md={4} className={styles.drop_zone_top}>
            <AppDropZones
              fileList={thumbnailImages}
              setFileList={setThumbnailImages}
              attachmentType={AttachmentType.THUMBNAIL_INVENTORY}
              maxLength={1}
              maxCount={1}
              multiple={false}
              handleAfterChange={handleAfterChange}
              placeholder={messages['common.dragAvatarNote'] as string}
            />
          </Col> */}
          <Col xs={24} className={styles.drop_zone_bottom}>
            <AppDropZones
              fileList={inventoryImages}
              setFileList={setInventoryImages}
              maxLength={20}
              multiple={true}
              handleAfterChange={handleAfterChange}
              placeholder={
                <div style={{ marginTop: 16 }}>
                  <TextParagraph>
                    Kéo thả ảnh sản phẩm vào đây hoặc chọn file để tải lên
                  </TextParagraph>
                  <TextParagraph>
                    Ảnh tải lên đầu tiên sẽ là ảnh đại diện
                  </TextParagraph>
                  <TextParagraph>
                    Dùng ảnh thật, không trùng, không chèn số điện thoại. Tối
                    thiểu 1 ảnh đại diện, tối đa 20 ảnh, mỗi hình tối đa 20MB.
                  </TextParagraph>
                  <TextParagraph>Hỗ trợ file: PNG, JPG, JPEG.</TextParagraph>
                </div>
              }
            />
          </Col>
          <Col xs={24}>
            <AppFormItem
              name="video"
              extra={
                <AppParagraph type="secondary" style={{ marginTop: 8 }}>
                  <IntlMessages id="common.addVideosFromSocialNetWorks" />
                </AppParagraph>
              }
              label={
                <div
                  style={{ display: 'flex', flexDirection: 'column', gap: 4 }}
                >
                  <AppParagraph strong>Video</AppParagraph>
                </div>
              }
              rules={[
                {
                  validator: (_, v) => {
                    if (v) return Validators.TikTokYoutobeURL(v);
                  },
                  warningOnly: true,
                  message: messages['validator.videoUrl'] as string,
                },
              ]}
            >
              <AppInput
                type="text"
                placeholder="Nhập link video"
                maxLength={255}
              />
            </AppFormItem>
          </Col>
        </Row>
      </AppForm>
    </div>
  );
};

export default Step2;

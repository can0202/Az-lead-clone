import { Col, Divider, Flex, message, Row, Space } from 'antd';
import { useState } from 'react';
import { FormInstance } from 'antd/lib';
import { CSSTransition, SwitchTransition } from 'react-transition-group';
import { useDispatch } from 'react-redux';

import AppParagraph from 'components/atoms/AppPharagraph';
import IntlMessages from '@crema/utility/IntlMessages';
import AppProgress from 'components/molecules/AppProgress';
import AppButton from 'components/atoms/AppButton';
import { loadState } from 'utils/LocalStore';
import { onGetCurrentUser, onVerifyAccount } from 'redux/actions/Auth';
import { AttachmentType } from 'shared/constants/AppVariables';
import { onUploadAttachmentBase64 } from 'redux/actions/Files';
import { onUploadFile } from 'redux/actions/UploadCommon';

import styles from './index.module.scss';
import UploadFile from './UploadFile';
import FaceAuthentication from './FaceAuthentication';
import { IKYCSteps, KYCSteps } from '..';
import FillInformation from './FillInformation';
type Props = {
  form: FormInstance;
  setStep: React.Dispatch<React.SetStateAction<IKYCSteps>>;
};

const VerifyAccount = (props: Props) => {
  const dispatch = useDispatch();
  const [loading, setLoading] = useState(false);
  const [disabled, setDisabled] = useState(false);
  const { form, setStep } = props;
  const items = [
    {
      title: 'Điền thông tin',
      content: <FillInformation form={form} setDisabled={setDisabled} />,
    },
    {
      title: 'Tải lên giấy tờ',
      content: <UploadFile setDisabled={setDisabled} />,
    },
    {
      title: 'Xác thực khuôn mặt',
      content: <FaceAuthentication setDisabled={setDisabled} />,
    },
  ];
  const [current, setCurrent] = useState(0);

  const base64ToBlob = (base64, mimeType) => {
    const byteString = atob(base64.split(',')[1]);
    const arrayBuffer = new ArrayBuffer(byteString.length);
    const uint8Array = new Uint8Array(arrayBuffer);

    for (let i = 0; i < byteString.length; i++) {
      uint8Array[i] = byteString.charCodeAt(i);
    }

    return new Blob([uint8Array], { type: mimeType });
  };

  const next = async () => {
    const data = loadState('accountForm') || {};
    const files = loadState('accountFileAttachments') || {};

    const {
      EMPLOYEE_ID_CARD_BACK = [],
      EMPLOYEE_ID_CARD_FRONT = [],
      EMPLOYEE_FACE_IMAGE = [],
      EMPLOYEE_FACE_VIDEO = [],
    } = files;

    if (current === items.length - 1) {
      setLoading(true);
      try {
        // Load dữ liệu từ localStorage
        const capturedImage = localStorage.getItem('capturedImage');
        const capturedVideo = localStorage.getItem('capturedVideo');
        let newFiles = [...EMPLOYEE_ID_CARD_BACK, ...EMPLOYEE_ID_CARD_FRONT];
        if (capturedImage && capturedVideo) {
          const videoBlob = base64ToBlob(capturedVideo, 'video/webm');

          // Upload ảnh và video song song
          const [res1, res2]: any = await Promise.all([
            onUploadAttachmentBase64(
              capturedImage,
              AttachmentType.EMPLOYEE_FACE_IMAGE,
            ),
            dispatch(
              onUploadFile(videoBlob, AttachmentType.EMPLOYEE_FACE_VIDEO),
            ),
          ]);
          if (!res1 || !res2) {
            throw new Error('Upload failed');
          }
          newFiles = [
            ...EMPLOYEE_ID_CARD_BACK,
            ...EMPLOYEE_ID_CARD_FRONT,
            { uid: res1?.id, ...res1 },
            { uid: res2?.id, ...res2 },
          ];
        } else {
          newFiles = [
            ...EMPLOYEE_ID_CARD_BACK,
            ...EMPLOYEE_ID_CARD_FRONT,
            ...EMPLOYEE_FACE_IMAGE,
            ...EMPLOYEE_FACE_VIDEO,
          ];
        }

        // Chuẩn bị params
        const params = {
          name: data.name,
          email: data.email,
          createdDatePersonalId: data.createdDatePersonalId,
          birthday: data.birthday,
          personalId: data.personalId,
          fileAttachments: newFiles.map(({ uid }) => ({ id: uid })),
        };

        // Gửi yêu cầu xác thực tài khoản
        const res: any = await dispatch(onVerifyAccount(params));

        if (res) {
          // Xóa dữ liệu trong localStorage sau khi thành công
          [
            'accountForm',
            'accountFileAttachments',
            'capturedImage',
            'capturedVideo',
          ].forEach((key) => localStorage.removeItem(key));

          await dispatch(onGetCurrentUser());
        }
      } catch (error) {
        console.error('Error during verification process:', error);
      } finally {
        setLoading(false);
      }

      return;
    }

    if (current === 1) {
      if (
        EMPLOYEE_ID_CARD_BACK.length === 0 ||
        EMPLOYEE_ID_CARD_FRONT.length === 0
      ) {
        message.error('Vui lòng chọn đẩy đủ tài liệu');
        return;
      }
    }

    form
      .validateFields()
      .then(() => {
        setCurrent(current + 1);
      })
      .catch(() => {
        console.error('Please fill all the fields!');
      });
  };

  // Hàm quay lại bước trước
  const prev = () => {
    if (current === 0) {
      setStep(KYCSteps.GUIDELINE);
      return;
    }
    setCurrent(current - 1);
  };

  return (
    <Row className={styles.container}>
      <Col xs={24} className={styles.col_wrapper}>
        <AppParagraph className={styles.title}>
          <IntlMessages id="common.verifyAccount" />
        </AppParagraph>
      </Col>
      <Divider className={styles.divider} />
      <Col xs={24} className={styles.col_wrapper}>
        <Space direction="vertical" style={{ width: '100%' }} size={24}>
          <AppProgress
            current={current}
            items={items}
            className={styles.steps}
          />
          <SwitchTransition mode="out-in">
            <CSSTransition
              key={current}
              timeout={300}
              classNames="fade"
              unmountOnExit
            >
              <div className="steps-content">{items[current].content}</div>
            </CSSTransition>
          </SwitchTransition>
        </Space>
      </Col>
      <Divider className={styles.divider} />
      <Col xs={24} className={styles.col_wrapper}>
        <Flex justify="flex-end" gap={12}>
          <AppButton type="default" className={styles.button} onClick={prev}>
            <IntlMessages id="common.back" />
          </AppButton>
          <AppButton
            type="primary"
            htmlType="submit"
            loading={loading}
            className={styles.button}
            disabled={disabled}
            onClick={next}
          >
            {current === items.length - 1 ? (
              <IntlMessages id="common.verify" />
            ) : (
              <IntlMessages id="common.next" />
            )}
          </AppButton>
        </Flex>
      </Col>
    </Row>
  );
};
export default VerifyAccount;

import { useIntl } from 'react-intl';
import { Col, Collapse, Divider, Flex, List, Row, Space } from 'antd';
import { CollapseProps } from 'antd/lib';
import { useRef, useState } from 'react';
import SignaturePad from 'react-signature-canvas';
import { useRouter } from 'next/navigation';
import { useDispatch } from 'react-redux';

import IntlMessages from '@crema/utility/IntlMessages';
import AppButton from 'components/atoms/AppButton';
import AppText from 'components/atoms/AppText';
import { usePreRenderActions } from '@crema/utility/PreRenderProvider';
import { onVerificationSignature } from 'redux/actions/Auth';

import styles from './index.module.scss';
import { ISignContractSteps, SignContractSteps } from '..';
const steps = [
  'Nhập thông tin cần xác thực.',
  'Tải ảnh hai mặt CCCD gắn chip.',
  'Xác thực khuôn mặt.',
];
const rules = [
  'Đảm bảo quyền lợi và trách nhiệm: Hợp đồng xác định rõ ràng quyền lợi và trách nhiệm của cả hai bên, giúp bảo vệ quyền lợi hợp pháp.',
  'Ràng buộc pháp lý: Hợp đồng là tài liệu pháp lý, giúp đảm bảo rằng các điều khoản đã thỏa thuận sẽ được thi hành và nếu có tranh chấp, có thể được giải quyết theo quy định pháp luật.',
  'Xác định điều khoản dịch vụ: Hợp đồng nêu rõ các điều khoản liên quan đến dịch vụ, bao gồm phạm vi công việc, thời gian thực hiện, chi phí và phương thức thanh toán.',
  'Giảm thiểu rủi ro: Hợp đồng giúp giảm thiểu rủi ro cho cả hai bên bằng cách xác định rõ các điều kiện và điều khoản trong trường hợp có vấn đề phát sinh.',
  'Quy trình giải quyết tranh chấp: Hợp đồng có thể bao gồm điều khoản hướng dẫn quy trình giải quyết tranh chấp, giúp cả hai bên biết cách xử lý khi có vấn đề xảy ra.',
];

type Props = {
  setStep: React.Dispatch<React.SetStateAction<ISignContractSteps>>;
};
const Guideline = (props: Props) => {
  const { setStep } = props;
  const { messages } = useIntl();
  const router = useRouter();
  const dispatch = useDispatch();
  const { logout, getCurrentUserWithToken } = usePreRenderActions();
  const sigCanvas = useRef<SignaturePad | null>(null);
  const [loading, setLoading] = useState(false);
  const [imageURL, setImageURL] = useState(null);
  const items: CollapseProps['items'] = [
    {
      key: '1',
      label: messages['common.signContractPurpose'] as string,
      children: (
        <div className={styles.content}>
          <List
            className={styles.list}
            dataSource={rules}
            renderItem={(item, index) => (
              <List.Item>
                <Row gutter={[12, 0]} wrap={false}>
                  <Col>
                    <svg
                      width="20"
                      height="20"
                      viewBox="0 0 20 20"
                      fill="none"
                      xmlns="http://www.w3.org/2000/svg"
                    >
                      <path
                        d="M8.99935 2.24404C9.61815 1.88677 10.3805 1.88677 10.9993 2.24404L16.2162 5.256C16.835 5.61327 17.2162 6.27352 17.2162 6.98805V13.012C17.2162 13.7265 16.835 14.3868 16.2162 14.744L10.9993 17.756C10.3805 18.1133 9.61815 18.1133 8.99935 17.756L3.78247 14.744C3.16367 14.3868 2.78247 13.7265 2.78247 13.012V6.98805C2.78247 6.27352 3.16367 5.61327 3.78247 5.256L8.99935 2.24404Z"
                        fill="#316585"
                      />
                      <path
                        fill-rule="evenodd"
                        clip-rule="evenodd"
                        d="M8.84956 12.4481C8.93083 12.4826 9.018 12.5002 9.106 12.5C9.19401 12.5002 9.28117 12.4826 9.36245 12.4481C9.44373 12.4137 9.5175 12.3631 9.57948 12.2993L13.1529 8.65054C13.2712 8.52085 13.3356 8.34932 13.3326 8.17208C13.3295 7.99484 13.2592 7.82573 13.1364 7.70038C13.0137 7.57503 12.8481 7.50323 12.6745 7.50011C12.5009 7.49698 12.3329 7.56277 12.2059 7.68362L9.106 10.848L7.79278 9.508C7.66577 9.38716 7.49778 9.32137 7.32421 9.32449C7.15063 9.32762 6.98501 9.39942 6.86226 9.52477C6.7395 9.65012 6.66918 9.81922 6.66612 9.99646C6.66306 10.1737 6.72749 10.3452 6.84584 10.4749L8.63253 12.2993C8.69451 12.3631 8.76828 12.4137 8.84956 12.4481Z"
                        fill="#FEFEFE"
                      />
                    </svg>
                  </Col>
                  <Col>
                    <div className={styles.text}>{item}</div>
                  </Col>
                </Row>
              </List.Item>
            )}
          />
        </div>
      ),
    },
  ];

  const handleLogout = () => {
    logout();
    router.push('/');
  };

  const handleVerifySignature = async () => {
    setLoading(true);
    const res: any = await dispatch(onVerificationSignature(imageURL));
    if (res) {
      await getCurrentUserWithToken();
    }
    setLoading(false);
  };

  const handleRefreshCanvas = () => {
    sigCanvas?.current?.clear();
    setImageURL(null);
  };

  const handleSave = () => {
    if (sigCanvas?.current?.isEmpty()) {
      return;
    }
    const image = sigCanvas.current.getTrimmedCanvas().toDataURL('image/png');
    setImageURL(sigCanvas.current.getTrimmedCanvas().toDataURL('image/png'));
  };

  return (
    <div className={styles.sign_contract}>
      <h1 className={styles.title}>
        <IntlMessages id="common.signContract" />
      </h1>
      <Space
        direction="vertical"
        size={16}
        className={styles.sign_contract_content}
      >
        <div>
          <span className={styles.text}>
            Bằng việc ký chữ ký điện tử, bạn đã đồng ý với{' '}
            <a className={styles.link}>điều khoản hợp đồng</a> của Prohouzing.
          </span>
        </div>

        <div>
          <Flex justify="space-between">
            <AppText className={styles.text} strong>
              Chữ ký tay <span className={styles.required}>*</span>
            </AppText>
            <svg
              onClick={handleRefreshCanvas}
              className={styles.refresh_icon}
              xmlns="http://www.w3.org/2000/svg"
              width="20"
              height="21"
              viewBox="0 0 20 21"
              fill="none"
              style={{ cursor: `${imageURL ? 'pointer' : 'not-allowed'}` }}
            >
              <path
                fill-rule="evenodd"
                clip-rule="evenodd"
                d="M15.304 3.04785C15.6491 3.04785 15.929 3.32767 15.929 3.67285V7.20838C15.929 7.55356 15.6491 7.83338 15.304 7.83338H11.7684C11.4232 7.83338 11.1434 7.55356 11.1434 7.20838C11.1434 6.86321 11.4232 6.58339 11.7684 6.58339H13.7354C11.3642 4.71415 7.91624 4.87338 5.72855 7.06107C3.36913 9.42049 3.36913 13.2459 5.72855 15.6053C8.08796 17.9647 11.9133 17.9647 14.2728 15.6053C15.8535 14.0246 16.376 11.7855 15.8372 9.76806C15.7482 9.43457 15.9463 9.09203 16.2798 9.00297C16.6133 8.91391 16.9558 9.11206 17.0449 9.44555C17.694 11.8764 17.0656 14.5802 15.1566 16.4892C12.3091 19.3367 7.69224 19.3367 4.84466 16.4892C1.99709 13.6416 1.99709 9.02476 4.84466 6.17719C7.53801 3.48384 11.8142 3.33797 14.679 5.73957V3.67285C14.679 3.32767 14.9588 3.04785 15.304 3.04785Z"
                fill={`${imageURL ? '#121111' : '#9FA6AD'}`}
              />
            </svg>
          </Flex>
          <SignaturePad
            ref={sigCanvas}
            canvasProps={{
              className: styles.signatureCanvas,
            }}
            onEnd={handleSave}
          />
        </div>
        <Divider className={styles.divider} />
        <Collapse
          className={styles.collapse}
          items={items}
          expandIconPosition="end"
          bordered={false}
        />
      </Space>
      <div className={styles.sign_contract_footer}>
        <Row gutter={[16, 0]} justify={'space-between'}>
          <Col xs={12}>
            <AppButton
              type="default"
              className={styles.button}
              style={{ width: '100%' }}
              onClick={handleLogout}
            >
              <IntlMessages id="common.logout" />
            </AppButton>
          </Col>
          <Col xs={12}>
            <AppButton
              type="primary"
              loading={loading}
              className={styles.button}
              style={{ width: '100%' }}
              onClick={handleVerifySignature}
              disabled={!imageURL}
            >
              <IntlMessages id="common.sign" />
            </AppButton>
          </Col>
        </Row>
      </div>
    </div>
  );
};

export default Guideline;

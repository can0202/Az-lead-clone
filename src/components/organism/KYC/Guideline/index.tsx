import { useIntl } from 'react-intl';
import { Col, Collapse, Divider, List, Row, Space } from 'antd';
import { CollapseProps } from 'antd/lib';
import { SetStateAction } from 'react';

import IntlMessages from '@crema/utility/IntlMessages';
import AppParagraph from 'components/atoms/AppPharagraph';
import AppButton from 'components/atoms/AppButton';
import { usePreRenderActions } from '@crema/utility/PreRenderProvider';

import styles from './index.module.scss';
import { IKYCSteps, KYCSteps } from '..';
const steps = [
  'Nhập thông tin cần xác thực.',
  'Tải ảnh hai mặt CCCD gắn chip.',
  'Xác thực khuôn mặt.',
];
const rules = [
  'Bảo Vệ Khách Hàng: KYC giúp xác thực danh tính của bạn, từ đó bảo vệ tài khoản và thông tin cá nhân khỏi các hoạt động gian lận và lừa đảo.',
  'Tuân Thủ Quy Định Pháp Luật: Chúng tôi tuân thủ các quy định của cơ quan quản lý và luật pháp hiện hành liên quan đến phòng chống rửa tiền (AML) và tài trợ khủng bố (CFT).',
  'Xây Dựng Niềm Tin: Việc thực hiện KYC giúp chúng tôi xây dựng mối quan hệ tin cậy với khách hàng, đảm bảo rằng chúng tôi chỉ làm việc với những cá nhân và tổ chức hợp pháp.',
  'Cải Thiện Dịch Vụ: Thông qua việc hiểu rõ hơn về khách hàng, chúng tôi có thể cung cấp dịch vụ phù hợp và cá nhân hóa hơn, đáp ứng tốt hơn nhu cầu của bạn.',
  'Ngăn Ngừa Rủi Ro: KYC giúp chúng tôi đánh giá và quản lý rủi ro liên quan đến khách hàng, từ đó đảm bảo hoạt động kinh doanh an toàn và bền vững.',
];

type Props = {
  setStep: React.Dispatch<React.SetStateAction<IKYCSteps>>;
};
const Guideline = (props: Props) => {
  const { logout } = usePreRenderActions();
  const { setStep } = props;
  const { messages } = useIntl();
  const items: CollapseProps['items'] = [
    {
      key: '1',
      label: messages['common.authenticationPurpose'] as string,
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
  };

  const handleVerify = () => {
    setStep(KYCSteps.VERIFY);
  };
  return (
    <div className="login" style={{ maxWidth: '440px', width: '100%' }}>
      <h1 className={styles.title}>
        <IntlMessages id="common.verifyAccount" />
      </h1>
      <Space direction="vertical" size={24} style={{ width: '100%' }}>
        <AppParagraph type="secondary" className={styles.description}>
          {messages['common.verifyAccountDescription'] as string}
        </AppParagraph>
        <List
          className={styles.list}
          dataSource={steps}
          renderItem={(item, index) => (
            <List.Item>
              <div className={styles.text}>
                {index + 1}. {item}
              </div>
            </List.Item>
          )}
        />
        <Divider className={styles.divider} />
        <Collapse
          className={styles.collapse}
          items={items}
          expandIconPosition="end" // Đặt icon ở cuối
          bordered={false} // Loại bỏ viền nếu muốn
        />
        <Row gutter={[16, 16]} justify={'space-between'}>
          <Col xs={12}>
            <AppButton
              type="default"
              className={styles.button}
              onClick={handleLogout}
              style={{ width: '100%' }}
            >
              <IntlMessages id="common.logout" />
            </AppButton>
          </Col>
          <Col xs={12}>
            <AppButton
              type="primary"
              className={styles.button}
              onClick={handleVerify}
              style={{ width: '100%' }}
            >
              <IntlMessages id="common.verify" />
            </AppButton>
          </Col>
        </Row>
      </Space>
    </div>
  );
};

export default Guideline;

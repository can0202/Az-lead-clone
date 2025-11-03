import { Col, Divider, Row } from 'antd';
import { FormInstance } from 'antd/lib';
import { AppConfigType } from '../types';
import EmailSettings from './EmailSettings';
import AppForm from 'components/atoms/AppForm';
import useNotifications from './useNotifications';
import AppModalV3 from 'components/molecules/AppModalV3';
import NotificationSettings from './NotificationSettings';
import styles from './style.module.scss';

type NotificationProps = {
  form: FormInstance;
  activeKey: AppConfigType;
  setActiveKey: (key: AppConfigType) => void;
  setInformationDefault: (value: any) => void;
};

const Notifications = (props: NotificationProps) => {
  const { form, activeKey, setActiveKey, setInformationDefault } = props;
  const {
    modalProps,
    options,
    notiDisabled,
    emailDisabled,
    handleEmailSwitchChange,
    handleNotifySwitchChange,
  } = useNotifications(form, activeKey, setActiveKey, setInformationDefault);
  return (
    <div className={styles.notifications}>
      <AppModalV3 {...modalProps} />
      <AppForm form={form}>
        <Row gutter={[0, 24]}>
          <Col xs={24}>
            <NotificationSettings
              options={options}
              disabled={notiDisabled}
              handleSwitchChange={handleNotifySwitchChange}
            />
          </Col>
          <Divider style={{ margin: '0' }} />
          <Col xs={24}>
            <EmailSettings
              options={options}
              disabled={emailDisabled}
              handleSwitchChange={handleEmailSwitchChange}
            />
          </Col>
        </Row>
      </AppForm>
    </div>
  );
};
export default Notifications;

import { Col, Row } from 'antd';
import AppFormItem from 'components/atoms/AppFormItem';
import AppSelect from 'components/atoms/AppSelect';
import AppSwitch from 'components/atoms/AppSwitch';
import AppText from 'components/atoms/AppText';
import { SelectOptionProps } from 'types/object';
import { NotificationSettingSwitch } from '../types';
import AppTypo from 'components/atoms/AppTypo';
type NotificationSettingsProps = {
  options: Array<SelectOptionProps>;
  disabled: boolean;
  handleSwitchChange: (e: boolean) => void;
};
const NotificationSettings = (props: NotificationSettingsProps) => {
  const { options, disabled, handleSwitchChange } = props;
  return (
    <Row gutter={[0, 16]}>
      <Col xs={24}>
        <Row align={'middle'} justify={'space-between'}>
          <Col xs={20}>
            <AppTypo variant="p-md-med">Thông báo nhắc nhở</AppTypo>
          </Col>
          <Col xs={4} style={{ textAlign: 'right' }}>
            <AppFormItem name={'notiIsEnable'} valuePropName="checked">
              <AppSwitch onChange={handleSwitchChange} />
            </AppFormItem>
          </Col>
        </Row>
      </Col>
      {!disabled && (
        <>
          <Col xs={24}>
            <Row gutter={[0, 16]} align={'middle'} justify={'space-between'}>
              <Col flex={'auto'}>
                <AppText ellipsis>
                  Thông báo nhắc nhở công việc sắp bắt đầu trước
                </AppText>
              </Col>
              <Col flex={'120px'}>
                <AppFormItem name={'notiReminderStart'}>
                  <AppSelect
                    options={options}
                    disabled={disabled}
                    allowClear={false}
                  />
                </AppFormItem>
              </Col>
            </Row>
          </Col>
          <Col xs={24}>
            <Row gutter={[0, 16]} align={'middle'} justify={'space-between'}>
              <Col flex={'auto'}>
                <AppText ellipsis>
                  Thông báo công việc sắp hết hạn trước
                </AppText>
              </Col>
              <Col flex={'120px'}>
                <AppFormItem name={'notiReminderEnd'}>
                  <AppSelect
                    options={options}
                    disabled={disabled}
                    allowClear={false}
                  />
                </AppFormItem>
              </Col>
            </Row>
          </Col>
        </>
      )}
    </Row>
  );
};
export default NotificationSettings;

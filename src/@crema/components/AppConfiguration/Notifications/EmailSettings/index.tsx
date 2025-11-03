import { Col, Row } from 'antd';
import AppFormItem from 'components/atoms/AppFormItem';
import AppSelect from 'components/atoms/AppSelect';
import AppSwitch from 'components/atoms/AppSwitch';
import AppText from 'components/atoms/AppText';
import AppTypo from 'components/atoms/AppTypo';
import { SelectOptionProps } from 'types/object';
type EmailSettingsProps = {
  options: Array<SelectOptionProps>;
  disabled: boolean;
  handleSwitchChange: (e: boolean) => void;
};
const EmailSettings = (props: EmailSettingsProps) => {
  const { options, disabled, handleSwitchChange } = props;
  return (
    <Row gutter={[0, 16]}>
      <Col xs={24}>
        <Row align={'middle'} justify={'space-between'}>
          <Col xs={20}>
            <AppTypo variant="p-md-med">Email nhắc nhở</AppTypo>
          </Col>
          <Col xs={4} style={{ textAlign: 'right' }}>
            <AppFormItem name={'emailIsEnable'} valuePropName="checked">
              <AppSwitch
                onChange={(e) => {
                  handleSwitchChange(e);
                }}
              />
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
                <AppFormItem name={'emailReminderStart'}>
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
                <AppFormItem name={'emailReminderEnd'}>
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
export default EmailSettings;

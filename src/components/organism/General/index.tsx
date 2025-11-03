import React from 'react';
import { Col, Row } from 'antd';

import AppTypo from 'components/atoms/AppTypo';
import IntlMessages from '@crema/utility/IntlMessages';
import AppSwitch from 'components/atoms/AppSwitch';
import useGeneral from 'components/organism/General/useGeneral';
import AppSelect from 'components/atoms/AppSelect';

import styles from './style.module.scss';

const GeneralInfo = () => {
  const {
    timeOptions,
    enabledTaskReminderNotification,
    handleChangeEmailNotificationSwitch,
    emailNotificationLoading,
    taskReminderTime,
    handleChangeTaskReminderTime,
  } = useGeneral();
  return (
    <Row gutter={[16, 16]} className={styles.general_config}>
      <Col xs={24} className={styles.general_col_line}>
        <Row gutter={[8, 8]}>
          <Col xs={2}>
            <AppTypo variant="p-lg-semi">
              <IntlMessages id="common.stt" />
            </AppTypo>
          </Col>
          <Col xs={8}>
            <AppTypo variant="p-lg-semi">
              <IntlMessages id="common.type" />
            </AppTypo>
          </Col>
          <Col xs={8}>
            <AppTypo variant="p-lg-semi">
              <IntlMessages id="common.activity" />
            </AppTypo>
          </Col>
          <Col xs={6}>
            <AppTypo variant="p-lg-semi">
              <IntlMessages id="common.time" />
            </AppTypo>
          </Col>
        </Row>
      </Col>
      <Col xs={24} className={styles.general_col_line_bottom}>
        <Row gutter={[8, 8]} align={'middle'}>
          <Col xs={2}>
            <AppTypo variant="p-md-reg">1</AppTypo>
          </Col>
          <Col xs={8}>
            <AppTypo variant="p-md-reg">
              Thông báo công việc sắp đến hạn
            </AppTypo>
          </Col>
          <Col xs={8}>
            <AppSwitch
              loading={emailNotificationLoading}
              value={enabledTaskReminderNotification}
              onChange={(e) => handleChangeEmailNotificationSwitch(e)}
            />
          </Col>
          <Col xs={6}>
            <AppSelect
              onSearch={() => {}}
              disabled={!enabledTaskReminderNotification}
              options={timeOptions}
              value={taskReminderTime}
              onChange={(e) => handleChangeTaskReminderTime(e)}
              placeholder="Chọn giờ"
              style={{ width: '90%' }}
            />
          </Col>
        </Row>
      </Col>
    </Row>
  );
};

export default GeneralInfo;

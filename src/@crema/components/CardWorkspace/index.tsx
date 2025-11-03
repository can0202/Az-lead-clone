import { Col, Row } from 'antd';
import React from 'react';
import AvatarRender from 'components/molecules/AvatarRender';
import styles from './style.module.scss';
import AppTypo from 'components/atoms/AppTypo';
import { color } from 'echarts';
import AppText from 'components/atoms/AppText';

type PropsType = {
  avatar?: any;
  name?: any;
  date?: any;
  phone?: any;
  email?: any;
};

const CardWorkspace = (props: PropsType) => {
  const { avatar, name, date, phone, email } = props;
  return (
    <Row gutter={[0, 16]} className={styles.card_workspace}>
      <Col xs={24}>
        <Row gutter={[0, 8]}>
          <Col xs={24}>
            <AppTypo variant="h4">Chào bạn!</AppTypo>
          </Col>
          <Col xs={24}>
            <AppText style={{ color: '#5E6368' }}>
              Bạn đã trở thành thành viên tại <b>{name}</b> vào lúc {date}.
            </AppText>
          </Col>
        </Row>
      </Col>
      <Col xs={24}>
        <div className={styles.card_workspace_info}>
          <Row gutter={[0, 12]}>
            <Col xs={24}>
              <AvatarRender avatar={avatar} name={name} size={96} />
            </Col>
            <Col xs={24}>
              <AppTypo variant="p-lg-reg">{name}</AppTypo>
            </Col>
            <Col xs={24}>
              <ul>
                <li>
                  <span>Số điện thoại</span> <label>{phone || '-'}</label>
                </li>
                <li>
                  <span>Email</span> <label>{email || '-'}</label>
                </li>
              </ul>
            </Col>
          </Row>
        </div>
      </Col>
    </Row>
  );
};

export default CardWorkspace;

import { Col, Image, Row, Tooltip } from 'antd';
import React from 'react';

import AppAvatar from 'components/atoms/AppAvatar';
import IntlMessages from '@crema/utility/IntlMessages';
import { VerifyType } from 'types/models/Common';
import VerifiedIcon from 'assets/icon/verified Icon.svg';
import UnverifiedIcon from 'assets/icon/unverified Icon.svg';
import AppTypo from 'components/atoms/AppTypo';
import AppText from 'components/atoms/AppText';

import styles from './style.module.scss';

type PropsTypes = {
  employee: any;
  avatar: any;
  handleClick?: (type: number) => void;
};

const AvatarCardDetailInfo = (props: PropsTypes) => {
  const { employee, avatar, handleClick } = props;

  return (
    <Row gutter={[16, 8]} wrap={false}>
      <Col>
        <AppAvatar
          avatar={avatar}
          width={96}
          height={96}
          name={employee?.name}
        />
      </Col>
      <Col className={styles.info}>
        <Row gutter={[0, 8]}>
          <Col xs={24}>
            <AppTypo variant="h4">{employee?.name || '-'}</AppTypo>
          </Col>
          <Col xs={24}>
            <div className={styles.info_list}>
              <div className={styles.info_item_left}>
                <div
                  style={{
                    display: 'flex',
                    flexDirection: 'row',
                    justifyContent: 'space-between',
                  }}
                >
                  <AppText ellipsis style={{ color: '#7C8288' }}>
                    <IntlMessages id="common.email" />
                  </AppText>
                  {!employee?.isVerifiedEmail &&
                    employee?.email &&
                    employee?.isLoggedEmployee && (
                      <a
                        onClick={() => handleClick(VerifyType.EMAIL)}
                        href={null}
                        style={{ textDecoration: 'underline' }}
                      >
                        <IntlMessages id="common.verifyEmail" />
                      </a>
                    )}
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                  <AppText ellipsis>{employee?.email || '-'}</AppText>
                  {employee?.email &&
                    (employee?.isVerifiedEmail ? (
                      <Image src={VerifiedIcon.src} alt="" preview={false} />
                    ) : (
                      <Tooltip
                        arrow={{ pointAtCenter: true }}
                        placement="bottomRight"
                        title={<IntlMessages id="common.unverifiedEmail" />}
                      >
                        <img
                          src={UnverifiedIcon.src}
                          alt=""
                          className="verified-img"
                          style={{ cursor: 'pointer' }}
                        />
                      </Tooltip>
                    ))}
                </div>
              </div>
              <div className={styles.info_item_right}>
                <div
                  style={{
                    display: 'flex',
                    flexDirection: 'row',
                    justifyContent: 'space-between',
                  }}
                >
                  <p className="mb-0" style={{ color: '#7C8288' }}>
                    <IntlMessages id="common.phone" />
                  </p>
                  {!employee?.isVerifyPhone &&
                    employee?.phone &&
                    employee?.isLoggedEmployee && (
                      <a
                        onClick={() => handleClick(VerifyType.PHONE)}
                        href={null}
                        style={{ textDecoration: 'underline' }}
                      >
                        <IntlMessages id="common.verifyPhone" />
                      </a>
                    )}
                </div>
                <AppTypo variant="p-md-reg">
                  {employee?.phone || '-'}{' '}
                  {employee?.phone &&
                    (employee?.isVerifyPhone ? (
                      <Image src={VerifiedIcon.src} alt="" preview={false} />
                    ) : (
                      <Tooltip
                        arrow={{ pointAtCenter: true }}
                        placement="bottomRight"
                        title={<IntlMessages id="common.unverifiedPhone" />}
                      >
                        <img
                          src={UnverifiedIcon.src}
                          alt=""
                          className="verified-img"
                          style={{ cursor: 'pointer' }}
                        />
                      </Tooltip>
                    ))}
                </AppTypo>
              </div>
            </div>
          </Col>
        </Row>
      </Col>
    </Row>
  );
};

export default AvatarCardDetailInfo;

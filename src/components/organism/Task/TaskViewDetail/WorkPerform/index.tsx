import { Col, Row, Tooltip } from 'antd';
import React, { Fragment } from 'react';
import { useSelector } from 'react-redux';
import { AppState } from '@auth0/auth0-react';
import Image from 'next/image';

import AppText from 'components/atoms/AppText';
import InfoIcon from 'assets/icon/info.svg';
import AppCheckbox from 'components/atoms/AppCheckbox';
import IntlMessages from '@crema/utility/IntlMessages';
import { TaskPermission } from 'shared/constants/AppPermission';
import AvatarGroupDisplay from 'components/molecules/AvatarGroupDisplay';

import styles from './style.module.scss';
import useWorkPerform from './useWorkPerform';

type PropsTypes = {
  detailInfo: any;
};

const WorkPerform = (props: PropsTypes) => {
  const { detailInfo } = props;
  const { checked, assigneeValue, aloOptions } = useWorkPerform(detailInfo);

  const { menuPermissions } = useSelector<AppState, AppState['auth']>(
    ({ auth }) => auth,
  );
  const permission: Array<string> = menuPermissions
    ? menuPermissions['tasks']
    : [];
  let editTask = true;
  if (detailInfo?.specialStaffInCharges?.length > 0) {
    if (!permission.includes(TaskPermission.UPDATE_SPECIAL_EMPLOYEE)) {
      editTask = false;
    }
  }

  return (
    <Row
      gutter={[10, 10]}
      className={styles.work_perform}
      style={{ marginBottom: '24px' }}
    >
      <Col xs={24}>
        <Row className="col_item">
          <Col xs={9}>
            <AppText type="secondary">
              <IntlMessages id="common.jobAssigner" />
            </AppText>
          </Col>
          <Col xs={15}>
            {detailInfo?.createdBy ? (
              <AvatarGroupDisplay
                items={[detailInfo?.createdBy]}
                maxCount={1}
                justify="end"
              />
            ) : (
              <p
                style={{
                  marginBottom: 0,
                  lineHeight: '28px',
                  textAlign: 'right',
                }}
              >
                -
              </p>
            )}
          </Col>
        </Row>
      </Col>
      <Col xs={24}>
        <Row className="col_item">
          <Col xs={9}>
            <AppText type="secondary">
              <IntlMessages id="common.assignees" />
            </AppText>
          </Col>
          <Col xs={15}>
            {assigneeValue?.length > 0 ? (
              <AvatarGroupDisplay
                items={assigneeValue}
                maxCount={5}
                justify="end"
              />
            ) : (
              <p
                style={{
                  marginBottom: 0,
                  lineHeight: '28px',
                  textAlign: 'right',
                }}
              >
                -
              </p>
            )}
          </Col>
        </Row>
      </Col>
      <Col xs={24}>
        <Row className="col_item">
          <Col xs={9}>
            <AppText type="secondary">
              <IntlMessages id="common.reporters" />
            </AppText>
          </Col>
          <Col xs={15}>
            {detailInfo?.reporters?.length > 0 ? (
              <AvatarGroupDisplay
                items={detailInfo?.reporters}
                maxCount={5}
                justify="end"
              />
            ) : (
              <p
                style={{
                  marginBottom: 0,
                  lineHeight: '28px',
                  textAlign: 'right',
                }}
              >
                -
              </p>
            )}
          </Col>
        </Row>
      </Col>
      {checked && (
        <Fragment>
          <Col xs={24}>
            <Row className="col_item1" gutter={[0, 10]}>
              <Col xs={24}>
                <Row>
                  <Col>
                    <AppCheckbox checked={checked} disabled>
                      <IntlMessages id="common.limitAccessWorkInformation" />
                    </AppCheckbox>
                  </Col>
                  <Col>
                    <Tooltip
                      style={{
                        cursor: 'pointer',
                        width: '20px',
                        color: '#215dc4',
                      }}
                      overlayClassName="filter-ant-tooltip"
                      title={
                        'Vui lòng chỉnh sửa thông tin giới hạn truy cập tại chức năng Chỉnh sửa công việc.'
                      }
                    >
                      <Image
                        src={InfoIcon}
                        alt="info"
                        style={{
                          cursor: 'pointer',
                          width: '20px',
                        }}
                      />
                    </Tooltip>
                  </Col>
                </Row>
              </Col>
              <Col xs={24}>
                <Row
                  gutter={[10, 0]}
                  wrap={false}
                  align={'middle'}
                  justify={'space-between'}
                >
                  <Col>
                    <AppText type="secondary">
                      <IntlMessages id="common.limitWhoCanAccessWorkInformation" />
                    </AppText>
                  </Col>
                  <Col>
                    <AvatarGroupDisplay
                      items={aloOptions}
                      maxCount={5}
                      justify="end"
                    />
                  </Col>
                </Row>

                {/* <EmployeeGroupDisplay items={aloOptions} /> */}
              </Col>
            </Row>
          </Col>
          <Col xs={24}>
            <Row
              gutter={[10, 0]}
              wrap={false}
              align={'middle'}
              justify={'space-between'}
            >
              <Col>
                <AppText type="secondary">
                  <IntlMessages id="common.specialStaffInChargesExtra" />
                </AppText>
              </Col>
              <Col>
                <AvatarGroupDisplay
                  items={detailInfo?.specialStaffInChargesExtra}
                  maxCount={5}
                  justify="end"
                />
              </Col>
            </Row>
          </Col>
        </Fragment>
      )}
    </Row>
  );
};

export default WorkPerform;

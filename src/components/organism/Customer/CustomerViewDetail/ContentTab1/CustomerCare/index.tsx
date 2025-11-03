import { Col, Row } from 'antd';
import React from 'react';

import IntlMessages from '@crema/utility/IntlMessages';
import AppCheckbox from 'components/atoms/AppCheckbox';
import AppText from 'components/atoms/AppText';
import AvatarGroupDisplay from 'components/molecules/AvatarGroupDisplay';

type PropsTypes = {
  dataCustomerInfo: any;
};
const CustomerCare = (props: PropsTypes) => {
  const { dataCustomerInfo } = props;

  const staffInCharges = dataCustomerInfo?.staffInCharges ?? [];
  const specialStaffInCharges = dataCustomerInfo?.specialStaffInCharges ?? [];
  const specialStaffInChargesExtra =
    dataCustomerInfo?.specialStaffInChargesExtra ?? [];

  return (
    <Row gutter={[16, 16]} style={{ marginBottom: '24px' }}>
      <Col xs={12}>
        <Row className="col_item1">
          <Col xs={24} md={10}>
            <AppText type="secondary">
              <IntlMessages id="common.creator" />
            </AppText>
          </Col>
          <Col
            xs={24}
            md={14}
            style={{
              display: 'flex',
              justifyContent: 'flex-end',
              height: '28px',
            }}
          >
            <AvatarGroupDisplay
              items={[dataCustomerInfo?.createdBy]}
              maxCount={1}
            />
          </Col>
        </Row>
      </Col>
      <Col xs={12}>
        <Row className="col_item1">
          <Col xs={24} md={10}>
            <AppText type="secondary">
              <IntlMessages id="common.staffInCharge" />
            </AppText>
          </Col>
          <Col
            xs={24}
            md={14}
            style={{
              display: 'flex',
              justifyContent: 'flex-end',
              height: '28px',
            }}
          >
            {/* <EmployeeGroupDisplay items={staffInCharges} /> */}
            {staffInCharges?.length > 0 ? (
              <AvatarGroupDisplay items={staffInCharges} maxCount={5} />
            ) : (
              <p
                style={{
                  marginBottom: 0,
                  lineHeight: '28px',
                }}
              >
                -
              </p>
            )}
          </Col>
        </Row>
      </Col>
      <Col xs={24}>
        <Row className="col_item1" gutter={[0, 10]}>
          <Col xs={24} md={24}>
            <AppCheckbox checked={specialStaffInCharges?.length > 0} disabled>
              <IntlMessages id={'common.limitAccessCusotmerInformation'} />
            </AppCheckbox>
          </Col>
          <Col xs={24} md={24}>
            <Row>
              <Col xs={24} md={14}>
                <AppText type="secondary">
                  <IntlMessages id="common.limitWhoCanAccessCustomerInformation" />
                </AppText>
              </Col>
              <Col
                xs={24}
                md={10}
                style={{
                  display: 'flex',
                  justifyContent: 'flex-end',
                }}
              >
                {specialStaffInCharges?.length > 0 ? (
                  <AvatarGroupDisplay
                    items={specialStaffInCharges}
                    maxCount={10}
                  />
                ) : (
                  '-'
                )}
              </Col>
            </Row>
            {/* <EmployeeGroupDisplay items={specialStaffInCharges} /> */}
          </Col>
        </Row>
      </Col>
      <Col xs={24}>
        <Row className="col_item1">
          <Col xs={24} md={10}>
            <AppText type="secondary">
              <IntlMessages id="common.specialStaffInChargesExtra" />
            </AppText>
          </Col>
          <Col
            xs={24}
            md={14}
            style={{
              display: 'flex',
              justifyContent: 'flex-end',
            }}
          >
            {specialStaffInChargesExtra?.length > 0 ? (
              <AvatarGroupDisplay
                items={specialStaffInChargesExtra}
                maxCount={10}
                justify="start"
              />
            ) : (
              '-'
            )}
          </Col>
        </Row>
      </Col>
    </Row>
  );
};

export default CustomerCare;

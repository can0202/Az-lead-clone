import { Col, Image, Row } from 'antd';
import React, { useEffect, useState } from 'react';

import EmptyAvatar from 'assets/profile/empty-avatar.svg';
import RowDividerDisplay from 'components/molecules/RowDividerDisplay';
import IntlMessages from '@crema/utility/IntlMessages';
import AppAvatar from 'components/atoms/AppAvatar';

import styles from '../../style.module.scss';

type PropsTypes = {
  dataCustomerInfo: any;
};

const GeneralInfo = (props: PropsTypes) => {
  const { dataCustomerInfo } = props;
  const customerDetails = [];
  dataCustomerInfo?.customerDetails?.forEach((item: any) => {
    if (item?.configProperty?.sectionInForm === '1') {
      customerDetails?.push({
        configProperty: item?.configProperty,
        value: item?.value,
      });
    }
  });
  const [windowWidth, setWindowWidth] = useState(window.innerWidth);

  useEffect(() => {
    const handleResize = () => {
      setWindowWidth(window.innerWidth); // Update state to force re-render
    };

    window.addEventListener('resize', handleResize); // Listen to window resize events

    return () => {
      window.removeEventListener('resize', handleResize); // Clean up listener on unmount
    };
  }, []);

  return (
    <Row
      gutter={[0, 24]}
      style={{ marginBottom: '24px' }}
      className={styles.customer_info}
    >
      <Col xs={24}>
        <Row gutter={[16, 24]}>
          <Col flex={'0 1 96'}>
            <AppAvatar
              avatar={dataCustomerInfo?.avatar?.url}
              width={96}
              height={96}
              name={dataCustomerInfo?.name}
            />
          </Col>
          <Col
            style={{
              width: `${windowWidth > 430 ? 'calc(100% - 24px - 96px)' : '100%'}`,
            }}
          >
            <div className="customer-name">
              <h4 className="name">{dataCustomerInfo?.name}</h4>
              <div className="customer-info">
                <div className="item-info">
                  <label>
                    <IntlMessages id="common.email" />
                  </label>
                  <p className="mb-0">
                    {dataCustomerInfo?.email ? dataCustomerInfo?.email : '-'}
                  </p>
                </div>
                <div className="item-info">
                  <label>
                    <IntlMessages id="common.phone" />
                  </label>
                  <p className="mb-0" style={{ letterSpacing: 1 }}>
                    {dataCustomerInfo?.phone ? dataCustomerInfo?.phone : '-'}
                  </p>
                </div>
              </div>
            </div>
          </Col>
        </Row>
      </Col>
      <Col xs={24}>
        <Row gutter={[12, 12]} align={'middle'}>
          <Col xs={24} md={12}>
            <RowDividerDisplay
              labelId="common.customerType"
              valueId={dataCustomerInfo?.customerType?.name}
            />
          </Col>
          <Col xs={24} md={12}>
            <RowDividerDisplay
              labelId="common.status"
              valueId={dataCustomerInfo?.status?.name}
              isTag={dataCustomerInfo?.status ? true : false}
              color={dataCustomerInfo?.status?.color}
            />
          </Col>
          <Col xs={24} md={12}>
            <RowDividerDisplay
              labelId="common.tags"
              valueId={dataCustomerInfo?.tags
                ?.map((item: any) => item?.name || item?.code)
                ?.join(', ')}
              isTag={dataCustomerInfo?.tags ? true : false}
              color={dataCustomerInfo?.tags
                ?.map((item: any) => item?.color)
                ?.join(', ')}
              arrObj={dataCustomerInfo?.tags?.map((item: any) => item)}
            />
          </Col>
          <Col xs={24} md={12}>
            <RowDividerDisplay
              labelId="common.interestedInventories"
              valueId={dataCustomerInfo?.inventoryInterested
                ?.map(
                  (item: any) =>
                    `${item?.productCode} - ${item?.name || item?.productCode}`,
                )
                ?.join(', ')}
              isTag={false}
            />
          </Col>
          {dataCustomerInfo &&
            customerDetails?.map((item: any, index: any) => {
              const value = item?.value;
              const configPickList = !!item?.configProperty?.configPickList;
              let title = '';
              if (configPickList) {
                title =
                  value?.length > 0
                    ? value
                        ?.map((item: any) => item.name || item.code)
                        .join(', ')
                    : '-';
              } else {
                title = value ? value : '-';
              }
              return (
                <Col xs={24} md={12} key={index}>
                  <RowDividerDisplay
                    labelId={item?.configProperty?.description}
                    valueId={title}
                  />
                </Col>
              );
            })}
        </Row>
      </Col>
    </Row>
  );
};

export default GeneralInfo;

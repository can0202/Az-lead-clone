'use client';
import { Col, Row } from 'antd';
import LoadingOutlined from '@ant-design/icons/LoadingOutlined';
import { memo } from 'react';

import AppText from 'components/atoms/AppText';
import { CustomerAction } from 'shared/constants/AppVariables';
import AppLoader from '@crema/components/AppLoader';
import { CustomerPermission } from 'shared/constants/AppPermission';

import styles from './style.module.scss';

type PropsTypes = {
  loading?: boolean;
  column: any;
  permission: Array<string>;
  handleAction: (key: string, record: any, lanesInfo?: any) => void;
  handlePageChange: (page: number, currentColumn: string) => void;
};
const LaneHeader = (props: PropsTypes) => {
  const { loading, column, permission, handleAction, handlePageChange } = props;
  const name = column?.name;
  const color = column?.color;
  return (
    <Row
      className={styles.header}
      style={{ borderBottom: `2px solid #${color}`, marginBottom: 12 }}
    >
      <Col xs={18} className={styles.header_title}>
        <Row gutter={[8, 0]} align={'middle'} wrap={false}>
          <Col
            style={{
              display: 'flex',
            }}
          >
            <svg
              style={{ cursor: 'pointer' }}
              onClick={() => handlePageChange(1, column?.id)}
              xmlns="http://www.w3.org/2000/svg"
              width="20"
              height="20"
              viewBox="0 0 16 16"
              fill="none"
            >
              <path
                d="M2.45191 7.55556H1.95191V7.55556L2.45191 7.55556ZM2.45191 8.66667L2.09974 9.02161C2.29468 9.21502 2.60913 9.21502 2.80407 9.02161L2.45191 8.66667ZM3.92394 7.9105C4.11997 7.716 4.12121 7.39942 3.92672 7.20339C3.73223 7.00737 3.41565 7.00612 3.21962 7.20062L3.92394 7.9105ZM1.68419 7.20062C1.48817 7.00612 1.17159 7.00737 0.977092 7.20339C0.782598 7.39942 0.783842 7.716 0.979869 7.9105L1.68419 7.20062ZM12.4091 4.92853C12.5537 5.16377 12.8616 5.23723 13.0969 5.09261C13.3321 4.94799 13.4056 4.64005 13.261 4.40481L12.4091 4.92853ZM8.05128 1.5C4.6864 1.5 1.95191 4.20747 1.95191 7.55556H2.95191C2.95191 4.76714 5.23126 2.5 8.05128 2.5V1.5ZM1.95191 7.55556L1.95191 8.66667L2.95191 8.66667L2.95191 7.55556L1.95191 7.55556ZM2.80407 9.02161L3.92394 7.9105L3.21962 7.20062L2.09974 8.31173L2.80407 9.02161ZM2.80407 8.31173L1.68419 7.20062L0.979869 7.9105L2.09974 9.02161L2.80407 8.31173ZM13.261 4.40481C12.1901 2.66285 10.2569 1.5 8.05128 1.5V2.5C9.89763 2.5 11.5138 3.4723 12.4091 4.92853L13.261 4.40481Z"
                fill="#121111"
              />
              <path
                d="M13.5439 7.33203L13.8954 6.97642C13.7006 6.7839 13.3872 6.7839 13.1924 6.97642L13.5439 7.33203ZM12.0683 8.08753C11.8719 8.28165 11.87 8.59823 12.0641 8.79463C12.2583 8.99102 12.5748 8.99287 12.7712 8.79875L12.0683 8.08753ZM14.3166 8.79875C14.513 8.99287 14.8295 8.99102 15.0237 8.79463C15.2178 8.59823 15.2159 8.28165 15.0195 8.08753L14.3166 8.79875ZM3.54659 11.0694C3.40157 10.8344 3.0935 10.7615 2.85851 10.9065C2.62351 11.0516 2.55057 11.3596 2.6956 11.5946L3.54659 11.0694ZM7.92312 14.4987C11.298 14.4987 14.0439 11.793 14.0439 8.44314H13.0439C13.0439 11.2298 10.7568 13.4987 7.92312 13.4987V14.4987ZM14.0439 8.44314V7.33203H13.0439V8.44314H14.0439ZM13.1924 6.97642L12.0683 8.08753L12.7712 8.79875L13.8954 7.68764L13.1924 6.97642ZM13.1924 7.68764L14.3166 8.79875L15.0195 8.08753L13.8954 6.97642L13.1924 7.68764ZM2.6956 11.5946C3.77067 13.3367 5.71066 14.4987 7.92312 14.4987V13.4987C6.06812 13.4987 4.4452 12.5256 3.54659 11.0694L2.6956 11.5946Z"
                fill="#121111"
              />
            </svg>
          </Col>
          <Col className="title limit-text limit-text-1">
            <AppText title={name}>{name}</AppText>
          </Col>
          <Col className="number" flex={'none'}>
            <span>{column?.totalElements}</span>
          </Col>
        </Row>
      </Col>
      <Col xs={6}>
        <Row align={'middle'} gutter={[8, 0]} justify={'end'}>
          <Col flex={'24px'}>
            {loading && (
              <AppLoader
                style={{
                  marginTop: -4,
                }}
                indicator={
                  <LoadingOutlined
                    style={{
                      fontSize: 20,
                    }}
                    spin
                  />
                }
              />
            )}
          </Col>
          {/* <Col>
            <svg
              style={{ cursor: 'pointer' }}
              onClick={() => handlePageChange(1, column?.id)}
              xmlns="http://www.w3.org/2000/svg"
              width="20"
              height="20"
              viewBox="0 0 16 16"
              fill="none"
            >
              <path
                d="M2.45191 7.55556H1.95191V7.55556L2.45191 7.55556ZM2.45191 8.66667L2.09974 9.02161C2.29468 9.21502 2.60913 9.21502 2.80407 9.02161L2.45191 8.66667ZM3.92394 7.9105C4.11997 7.716 4.12121 7.39942 3.92672 7.20339C3.73223 7.00737 3.41565 7.00612 3.21962 7.20062L3.92394 7.9105ZM1.68419 7.20062C1.48817 7.00612 1.17159 7.00737 0.977092 7.20339C0.782598 7.39942 0.783842 7.716 0.979869 7.9105L1.68419 7.20062ZM12.4091 4.92853C12.5537 5.16377 12.8616 5.23723 13.0969 5.09261C13.3321 4.94799 13.4056 4.64005 13.261 4.40481L12.4091 4.92853ZM8.05128 1.5C4.6864 1.5 1.95191 4.20747 1.95191 7.55556H2.95191C2.95191 4.76714 5.23126 2.5 8.05128 2.5V1.5ZM1.95191 7.55556L1.95191 8.66667L2.95191 8.66667L2.95191 7.55556L1.95191 7.55556ZM2.80407 9.02161L3.92394 7.9105L3.21962 7.20062L2.09974 8.31173L2.80407 9.02161ZM2.80407 8.31173L1.68419 7.20062L0.979869 7.9105L2.09974 9.02161L2.80407 8.31173ZM13.261 4.40481C12.1901 2.66285 10.2569 1.5 8.05128 1.5V2.5C9.89763 2.5 11.5138 3.4723 12.4091 4.92853L13.261 4.40481Z"
                fill="#121111"
              />
              <path
                d="M13.5439 7.33203L13.8954 6.97642C13.7006 6.7839 13.3872 6.7839 13.1924 6.97642L13.5439 7.33203ZM12.0683 8.08753C11.8719 8.28165 11.87 8.59823 12.0641 8.79463C12.2583 8.99102 12.5748 8.99287 12.7712 8.79875L12.0683 8.08753ZM14.3166 8.79875C14.513 8.99287 14.8295 8.99102 15.0237 8.79463C15.2178 8.59823 15.2159 8.28165 15.0195 8.08753L14.3166 8.79875ZM3.54659 11.0694C3.40157 10.8344 3.0935 10.7615 2.85851 10.9065C2.62351 11.0516 2.55057 11.3596 2.6956 11.5946L3.54659 11.0694ZM7.92312 14.4987C11.298 14.4987 14.0439 11.793 14.0439 8.44314H13.0439C13.0439 11.2298 10.7568 13.4987 7.92312 13.4987V14.4987ZM14.0439 8.44314V7.33203H13.0439V8.44314H14.0439ZM13.1924 6.97642L12.0683 8.08753L12.7712 8.79875L13.8954 7.68764L13.1924 6.97642ZM13.1924 7.68764L14.3166 8.79875L15.0195 8.08753L13.8954 6.97642L13.1924 7.68764ZM2.6956 11.5946C3.77067 13.3367 5.71066 14.4987 7.92312 14.4987V13.4987C6.06812 13.4987 4.4452 12.5256 3.54659 11.0694L2.6956 11.5946Z"
                fill="#121111"
              />
            </svg>
          </Col> */}
          {permission?.includes(CustomerPermission.ADD) && (
            <Col>
              {/* <svg
                style={{ cursor: 'pointer' }}
                onClick={() => {
                  const lanesInfo = {
                    status: column?.id,
                  };
                  handleAction(CustomerAction.ADD, null, lanesInfo);
                }}
                xmlns="http://www.w3.org/2000/svg"
                width="20"
                height="20"
                viewBox="0 0 16 16"
                fill="none"
              >
                <g clip-path="url(#clip0_6119_87568)">
                  <circle
                    cx="8.00016"
                    cy="8.00004"
                    r="6.66667"
                    stroke="#D1132A"
                  />
                  <path
                    d="M10 8.00002L8 8.00002M8 8.00002L6 8.00002M8 8.00002L8 6M8 8.00002L8 10"
                    stroke="#D1132A"
                    stroke-linecap="round"
                  />
                </g>
                <defs>
                  <clipPath id="clip0_6119_87568">
                    <rect width="16" height="16" fill="white" />
                  </clipPath>
                </defs>
              </svg> */}
              <svg
                style={{ cursor: 'pointer' }}
                onClick={() => {
                  const lanesInfo = {
                    status: column?.id,
                  };
                  handleAction(CustomerAction.ADD, null, lanesInfo);
                }}
                xmlns="http://www.w3.org/2000/svg"
                width="20"
                height="20"
                viewBox="0 0 16 16"
                fill="none"
              >
                <g clip-path="url(#clip0_18768_120089)">
                  <circle
                    cx="8.00016"
                    cy="8.00016"
                    r="6.66667"
                    stroke="#316585"
                  />
                  <path
                    d="M10 8.00002L8 8.00002M8 8.00002L6 8.00002M8 8.00002L8 6M8 8.00002L8 10"
                    stroke="#316585"
                    stroke-linecap="round"
                  />
                </g>
                <defs>
                  <clipPath id="clip0_18768_120089">
                    <rect width="16" height="16" fill="white" />
                  </clipPath>
                </defs>
              </svg>
            </Col>
          )}
        </Row>
      </Col>
    </Row>
  );
};

export default memo(LaneHeader);

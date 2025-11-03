import React from 'react';
import { Col, Row } from 'antd';

import AppCard from 'components/atoms/AppCard';
import AppTypo from 'components/atoms/AppTypo';
import AppButton from 'components/atoms/AppButton';

import styles from './style.module.scss';
import AppList from '../AppList';
import Item from './item';

type PropsType = {
  title?: string;
  loading?: boolean;
  dataSource?: any;
  handleClick?: any;
  isActivity?: boolean;
};

const RecentlyDashboard = (props: PropsType) => {
  const { title, loading, dataSource, handleClick, isActivity = false } = props;
  return (
    <AppCard
      title={
        <Row
          gutter={[8, 8]}
          wrap={false}
          align={'middle'}
          justify={'space-between'}
        >
          <Col>
            <AppTypo variant="p-lg-semi">{title}</AppTypo>
          </Col>
          <Col>
            <AppButton
              type="default"
              onClick={() => {
                handleClick();
              }}
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="20"
                height="20"
                viewBox="0 0 20 20"
                fill="none"
              >
                <path
                  d="M10.0657 1.875C6.07114 1.875 2.78729 4.9275 2.4671 8.81944H1.66666C1.41342 8.81944 1.18522 8.97225 1.08877 9.2064C0.992317 9.44055 1.04669 9.70976 1.22646 9.88812L2.6263 11.277C2.86997 11.5188 3.26303 11.5188 3.50671 11.277L4.90655 9.88812C5.08631 9.70976 5.14069 9.44055 5.04424 9.2064C4.94779 8.97225 4.71958 8.81944 4.46635 8.81944H3.72231C4.03874 5.62639 6.75397 3.125 10.0657 3.125C12.3737 3.125 14.3939 4.34037 15.513 6.16066C15.6937 6.45471 16.0787 6.54654 16.3727 6.36576C16.6668 6.18499 16.7586 5.80006 16.5778 5.50601C15.2392 3.32856 12.8227 1.875 10.0657 1.875Z"
                  fill="#1D3D50"
                />
                <path
                  d="M17.3676 8.72215C17.1241 8.4815 16.7324 8.4815 16.4889 8.72215L15.0837 10.111C14.9034 10.2892 14.8486 10.5586 14.9449 10.793C15.0412 11.0275 15.2696 11.1806 15.523 11.1806H16.2723C15.9546 14.3718 13.2299 16.875 9.90227 16.875C7.58352 16.875 5.55486 15.6586 4.43161 13.8384C4.25033 13.5447 3.86525 13.4535 3.5715 13.6348C3.27776 13.8161 3.18658 14.2012 3.36786 14.4949C4.7117 16.6725 7.13669 18.125 9.90227 18.125C13.9088 18.125 17.2062 15.0744 17.5276 11.1806H18.3334C18.5869 11.1806 18.8152 11.0275 18.9116 10.793C19.0079 10.5586 18.9531 10.2892 18.7728 10.111L17.3676 8.72215Z"
                  fill="#1D3D50"
                />
              </svg>
            </AppButton>
          </Col>
        </Row>
      }
      className={styles.recent_dashboard}
    >
      <AppList
        className={styles.recent_dashboard_list}
        loading={loading}
        dataSource={dataSource}
        renderItem={(item) => <Item item={item} isActivity={isActivity} />}
      />
    </AppCard>
  );
};

export default RecentlyDashboard;

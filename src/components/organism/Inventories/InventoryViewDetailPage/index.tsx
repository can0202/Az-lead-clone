import { Col, Row, Tabs } from 'antd';
import { useState } from 'react';

import IntlMessages from '@crema/utility/IntlMessages';
import AppTabs from 'components/atoms/AppTabs';
import AppTitleLable from 'components/atoms/AppTitleLable';
import AppButton from 'components/atoms/AppButton';
import { initialUrl } from 'shared/constants/AppConst';

import ContentTab3 from './ContentTab3';
import ContentTab2 from './ContentTab2';
import styles from './style.module.scss';
import GenaralInfomation from '../InventoryViewDetail/GenaralInfomation';

type PropsTypes = {
  record: any;
};

const InventoryViewDetailPage = (props: PropsTypes) => {
  const { record } = props;
  const [activeValue, setActiveValue] = useState('1');
  const [isLoading, setIsLoading] = useState(false);
  const handleChange = (e: string) => {
    setActiveValue(e);
  };

  return (
    <Row
      style={{
        width: '100%',
        display: 'block',
        height: '100%',
      }}
    >
      <Col xs={24} className={styles.header_title}>
        <AppTitleLable
          title={'common.inventoryInfo'}
          recordTitle={record?.code}
        />
      </Col>
      <Col xs={24} className={styles.tab_content}>
        <AppTabs
          defaultActiveKey={activeValue}
          onChange={handleChange}
          destroyInactiveTabPane
          className={styles.inventory_view_detail}
        >
          <Tabs.TabPane
            tab={<IntlMessages id="common.generalInfomation" />}
            key="1"
          >
            <GenaralInfomation
              record={record}
              activeValue={activeValue}
              setIsLoading={setIsLoading}
              isLoading={isLoading}
            />
          </Tabs.TabPane>
          <Tabs.TabPane
            tab={<IntlMessages id="common.interestedCustomers" />}
            key="2"
          >
            <ContentTab2 inventoryRecord={record} activeValue={activeValue} />
          </Tabs.TabPane>
          <Tabs.TabPane tab={<IntlMessages id="common.relatedTasks" />} key="3">
            <ContentTab3 record={record} activeValue={activeValue} />
          </Tabs.TabPane>
        </AppTabs>
      </Col>
      <Col xs={24} className={styles.footer_container}>
        <AppButton type="primary" href={initialUrl} style={{ width: 'auto' }}>
          <IntlMessages id="common.backHome" />
        </AppButton>
      </Col>
    </Row>
  );
};

export default InventoryViewDetailPage;

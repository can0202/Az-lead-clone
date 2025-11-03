import { Tabs } from 'antd';
import React, { useState } from 'react';

import IntlMessages from '@crema/utility/IntlMessages';
import AppTabs from 'components/atoms/AppTabs';

import styles from './style.module.scss';
import ContentTab1 from './ContentTab1';
import ContentTab2 from './ContentTab2';
import ContentTab3 from './ContentTab3';
import ContentTab4 from './ContentTab4';

type PropsTypes = {
  record: any;
};

const CustomerViewDetailDrawer = (props: PropsTypes) => {
  const { record } = props;
  const [activeKey, setActiveKey] = useState('1');
  const handleChange = (e: string) => {
    setActiveKey(e);
  };

  return (
    <AppTabs
      className={styles.customer_view_detail}
      defaultActiveKey={activeKey}
      onChange={handleChange}
      destroyInactiveTabPane
    >
      <Tabs.TabPane
        tab={<IntlMessages id="common.generalInfomation" />}
        key="1"
      >
        <ContentTab1 record={record} activeKey={activeKey} />
      </Tabs.TabPane>
      <Tabs.TabPane
        tab={<IntlMessages id="common.interestedInventories" />}
        key="2"
      >
        <ContentTab2 record={record} activeKey={activeKey} />
      </Tabs.TabPane>
      <Tabs.TabPane tab={<IntlMessages id="common.relatedTasks" />} key="3">
        <ContentTab3 record={record} activeKey={activeKey} />
      </Tabs.TabPane>
      <Tabs.TabPane tab={<IntlMessages id="common.customerLog" />} key="4">
        <ContentTab4 data={record} activeKey={activeKey} />
      </Tabs.TabPane>
    </AppTabs>
  );
};

export default CustomerViewDetailDrawer;

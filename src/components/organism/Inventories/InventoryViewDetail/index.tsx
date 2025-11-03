import { Tabs } from 'antd';
import { useState } from 'react';

import IntlMessages from '@crema/utility/IntlMessages';
import AppTabs from 'components/atoms/AppTabs';

import GenaralInfomation from './GenaralInfomation';
import ContentTab2 from './ContentTab2';
import ContentTab3 from './ContentTab3';
import styles from './style.module.scss';

type PropsTypes = {
  inventoryRecord: any;
};

const InventoryViewDetail = (props: PropsTypes) => {
  const { inventoryRecord } = props;
  const [activeValue, setActiveValue] = useState('1');
  const [isLoading, setIsLoading] = useState(false);
  const handleChange = (e: string) => {
    setActiveValue(e);
  };

  return (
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
          record={inventoryRecord}
          activeValue={activeValue}
          setIsLoading={setIsLoading}
          isLoading={isLoading}
        />
      </Tabs.TabPane>
      <Tabs.TabPane
        tab={<IntlMessages id="common.interestedCustomers" />}
        key="2"
      >
        <ContentTab2
          inventoryRecord={inventoryRecord}
          activeValue={activeValue}
        />
      </Tabs.TabPane>
      <Tabs.TabPane tab={<IntlMessages id="common.relatedTasks" />} key="3">
        <ContentTab3 record={inventoryRecord} activeValue={activeValue} />
      </Tabs.TabPane>
    </AppTabs>
  );
};

export default InventoryViewDetail;

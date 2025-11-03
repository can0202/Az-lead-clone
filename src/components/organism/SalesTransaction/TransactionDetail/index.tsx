import React, { useEffect, useState } from 'react';
import { Tabs } from 'antd';

import IntlMessages from '@crema/utility/IntlMessages';
import AppTag from 'components/atoms/AppTag';

import styles from './style.module.scss';
import ContentTab1 from './ContentTab1';
import ContentTab2 from './ContentTab2';
import ContentTab3 from './ContentTab3';

type PropsTypes = {
  record?: any;
  viewerActiveValue: string;
};

const TransactionDetail = (props: PropsTypes) => {
  const { record, viewerActiveValue } = props;
  const [loading, setLoading] = useState(false);
  const [keyValue, setKeyValue] = useState('1');

  const handleChange = (e: string) => {
    setKeyValue(e);
  };
  useEffect(() => {
    setKeyValue(viewerActiveValue);
  }, [viewerActiveValue]);

  return (
    <div className={styles.app_detail_program}>
      <Tabs
        defaultActiveKey={viewerActiveValue}
        onChange={handleChange}
        destroyInactiveTabPane
      >
        <Tabs.TabPane tab={<IntlMessages id="common.inventoryInfo" />} key="1">
          <ContentTab1
            record={record}
            keyValue={keyValue}
            setLoading={setLoading}
            loading={loading}
          />
        </Tabs.TabPane>
        <Tabs.TabPane tab={<IntlMessages id="common.salesProgram" />} key="2">
          <ContentTab2
            record={record}
            keyValue={keyValue}
            setLoading={setLoading}
            loading={loading}
          />
        </Tabs.TabPane>
        <Tabs.TabPane tab={<IntlMessages id="common.personTrading" />} key="3">
          <ContentTab3
            record={record}
            keyValue={keyValue}
            setLoading={setLoading}
            loading={loading}
          />
        </Tabs.TabPane>
      </Tabs>
      <div className={styles.status_tab}>
        <AppTag color={record?.status?.color} title={record?.status?.name} />
      </div>
    </div>
  );
};

export default TransactionDetail;

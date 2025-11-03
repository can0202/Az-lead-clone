import { Tabs } from 'antd';
import React, { useEffect, useState } from 'react';
import { useSelector } from 'react-redux';
import { AppState } from '@auth0/auth0-react';

import IntlMessages from '@crema/utility/IntlMessages';
import { TaskPermission } from 'shared/constants/AppPermission';

import styles from './style.module.scss';
import ContentTab2 from './ContentTab2';
import ContentTab1 from './ContentTab1';

interface PropsTypes {
  record: any;
}
const ActivitiesTabs = (props: PropsTypes) => {
  const { menuPermissions } = useSelector<AppState, AppState['auth']>(
    ({ auth }) => auth,
  );
  const permission: Array<string> = menuPermissions
    ? menuPermissions['tasks']
    : [];
  const { record } = props;
  const [activeValue, setActiveValue] = useState('1');
  const handleChange = (e: string) => {
    setActiveValue(e);
  };

  useEffect(() => {
    if (record) {
      if (permission?.includes(TaskPermission.VIEW_COMMENTS)) {
        setActiveValue('1');
        return;
      }
      if (permission?.includes(TaskPermission.VIEW_LOGS)) {
        setActiveValue('2');
        return;
      }
    }
  }, [record]);
  return (
    <div className={styles.app_acties_tab}>
      <Tabs
        defaultActiveKey={activeValue}
        onChange={handleChange}
        destroyInactiveTabPane
      >
        {permission?.includes(TaskPermission.VIEW_COMMENTS) && (
          <Tabs.TabPane tab={<IntlMessages id="common.discuss" />} key="1">
            <ContentTab1 activeValue={activeValue} record={record} />
          </Tabs.TabPane>
        )}

        {permission?.includes(TaskPermission.VIEW_LOGS) && (
          <Tabs.TabPane tab={<IntlMessages id="common.logWork" />} key="2">
            <ContentTab2 activeValue={activeValue} record={record} />
          </Tabs.TabPane>
        )}
      </Tabs>
    </div>
  );
};

export default ActivitiesTabs;

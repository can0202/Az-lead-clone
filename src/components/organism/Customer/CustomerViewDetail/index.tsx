import { Tabs } from 'antd';
import { useState } from 'react';
import { AppState } from '@auth0/auth0-react';
import { useSelector } from 'react-redux';

import { CustomerPermission } from 'shared/constants/AppPermission';
import AppTabs from 'components/atoms/AppTabs';
import AppTag from 'components/atoms/AppTag';
import IntlMessages from '@crema/utility/IntlMessages';

import ContentTab1 from './ContentTab1';
import ContentTab2 from './ContentTab2';
import styles from './style.module.scss';
import ContentTab4 from './ContentTab4';
import ContentTab3 from './ContentTab3';

type PropsTypes = {
  record: any;
};
const CustomerViewDetail = (props: PropsTypes) => {
  const { menuPermissions } = useSelector<AppState, AppState['auth']>(
    ({ auth }) => auth,
  );
  const permission: Array<string> = menuPermissions
    ? menuPermissions['customers']
    : [];
  const { record } = props;
  const [activeValue, setActiveValue] = useState('1');
  const handleChange = (e: string) => {
    setActiveValue(e);
  };
  return (
    <div className={styles.app_detail_program}>
      <AppTabs
        defaultActiveKey={activeValue}
        onChange={handleChange}
        destroyInactiveTabPane
        tabBarExtraContent={
          activeValue != '1' && (
            <AppTag
              color={record?.status?.color}
              title={record?.status?.name}
            />
          )
        }
      >
        <Tabs.TabPane
          tab={<IntlMessages id="common.generalInfomation" />}
          key="1"
        >
          <ContentTab1 record={record} activeValue={activeValue} />
        </Tabs.TabPane>
        <Tabs.TabPane
          tab={<IntlMessages id="common.interestedInventories" />}
          key="2"
        >
          <ContentTab2 record={record} activeValue={activeValue} />
        </Tabs.TabPane>
        <Tabs.TabPane tab={<IntlMessages id="common.relatedTasks" />} key="3">
          <ContentTab3 record={record} activeValue={activeValue} />
        </Tabs.TabPane>
        {permission?.includes(CustomerPermission.VIEW_LOGS) && (
          <Tabs.TabPane tab={<IntlMessages id="common.customerLog" />} key="4">
            <ContentTab4 record={record} activeValue={activeValue} />
          </Tabs.TabPane>
        )}
      </AppTabs>
    </div>
  );
};

export default CustomerViewDetail;

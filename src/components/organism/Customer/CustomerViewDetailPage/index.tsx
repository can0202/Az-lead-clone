import { Col, Row, Tabs } from 'antd';
import { useState } from 'react';
import { useSelector } from 'react-redux';
import { AppState } from '@auth0/auth0-react';

import IntlMessages from '@crema/utility/IntlMessages';
import { CustomerPermission } from 'shared/constants/AppPermission';
import AppTitleLable from 'components/atoms/AppTitleLable';
import AppButton from 'components/atoms/AppButton';
import { initialUrl } from 'shared/constants/AppConst';
import AppTabs from 'components/atoms/AppTabs';

import ContentTab3 from './ContentTab3';
import ContentTab4 from './ContentTab4';
import styles from './style.module.scss';
import ContentTab2 from './ContentTab2';
import ContentTab1 from './ContentTab1';

type PropsTypes = {
  record: any;
};
const CustomerViewDetailPage = (props: PropsTypes) => {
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
    <Row>
      <Col xs={24} className={styles.tab_title}>
        <AppTitleLable
          title={'common.viewDetailCustomer'}
          recordTitle={record?.code}
        />
      </Col>
      <Col className={styles.tab_content}>
        <AppTabs
          defaultActiveKey={activeValue}
          onChange={handleChange}
          destroyInactiveTabPane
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
            <Tabs.TabPane
              tab={<IntlMessages id="common.customerLog" />}
              key="4"
            >
              <ContentTab4 record={record} activeValue={activeValue} />
            </Tabs.TabPane>
          )}
        </AppTabs>
      </Col>
      <Col xs={24} className={styles.tab_footer}>
        <AppButton type="primary" href={initialUrl} style={{ width: '150px' }}>
          <IntlMessages id="common.backHome" />
        </AppButton>
      </Col>
    </Row>
  );
};

export default CustomerViewDetailPage;

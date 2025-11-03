import React, { useState } from 'react';
import { Tabs } from 'antd';
import { useSelector } from 'react-redux';
import { AppState } from '@auth0/auth0-react';

import IntlMessages from '@crema/utility/IntlMessages';
import AppTag from 'components/atoms/AppTag';
import AppTabs from 'components/atoms/AppTabs';
import {
  EmployeesPermission,
  IEmployeesPermission,
} from 'shared/constants/AppPermission';

import ContentTab1 from './ContentTab1';
import ContentTab2 from './ContentTab2';
import IdentificationInformationTab from './IdentificationInformationTab';

export const getEmployeeInfo = (record: any) => {
  return `${record?.name ?? ''} - ${record?.position?.name} - ${record?.department?.name}`;
};

type PropsTypes = {
  record: any;
};

export const EmployeeViewDetailTabs = {
  general_info: 'general_info',
  identification_info: 'identification_info',
  logs: 'logs',
} as const;
export type IEmployeeViewDetailTabs = keyof typeof EmployeeViewDetailTabs;

export const EmployeeViewDetail = (props: PropsTypes) => {
  const { menuPermissions } = useSelector<AppState, AppState['auth']>(
    ({ auth }) => auth,
  );
  const permission: Array<IEmployeesPermission> = menuPermissions
    ? menuPermissions['employees']
    : [];

  const { record } = props;
  const [activeValue, setActiveValue] = useState<IEmployeeViewDetailTabs>(
    EmployeeViewDetailTabs.general_info,
  );
  const handleChange = (e: IEmployeeViewDetailTabs) => {
    setActiveValue(e);
  };

  return (
    <AppTabs
      defaultActiveKey={activeValue}
      onChange={handleChange}
      destroyInactiveTabPane
      tabBarExtraContent={
        <AppTag color={record?.status?.color} title={record?.status?.name} />
      }
    >
      <Tabs.TabPane
        tab={<IntlMessages id="common.generalInfomation" />}
        key={EmployeeViewDetailTabs.general_info}
      >
        <ContentTab1 record={record} activeValue={activeValue} />
      </Tabs.TabPane>

      {permission?.includes(EmployeesPermission.VIEW_VERIFICATION) && (
        <Tabs.TabPane
          tab={<IntlMessages id="common.identificationInfo" />}
          key={EmployeeViewDetailTabs.identification_info}
        >
          <IdentificationInformationTab
            record={record}
            activeValue={activeValue}
          />
        </Tabs.TabPane>
      )}

      {permission?.includes(EmployeesPermission.VIEW_LOGS) && (
        <Tabs.TabPane
          tab={<IntlMessages id="common.activityHistory" />}
          key={EmployeeViewDetailTabs.logs}
        >
          <ContentTab2 record={record} activeValue={activeValue} />
        </Tabs.TabPane>
      )}
    </AppTabs>
  );
};

export default EmployeeViewDetail;

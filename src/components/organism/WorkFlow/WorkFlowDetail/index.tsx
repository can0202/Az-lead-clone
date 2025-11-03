import { Col, Row, Skeleton, Tabs } from 'antd';
import React from 'react';

import IntlMessages from '@crema/utility/IntlMessages';
import AppText from 'components/atoms/AppText';
import AppTable from 'components/atoms/AppTable';
import RowDisplayV2 from 'components/molecules/RowDisplayV2';
import AppLoader from '@crema/components/AppLoader';
import AppTabs from 'components/atoms/AppTabs';

import useWorkFlowDetail from './useWorkFlowDetail';
import ContentTab1 from './ContentTab1';
import ContentTab2 from './ContentTab2';

type PropsTypes = {
  record: any;
};

const WorkFlowDetail = (props: PropsTypes) => {
  const { record } = props;
  const { loading, columns, dataSource, workflowDetail } =
    useWorkFlowDetail(record);

  if (loading) return <AppLoader />;
  return (
    <>
      <AppTabs defaultActiveKey={'1'} destroyInactiveTabPane>
        <Tabs.TabPane
          tab={<IntlMessages id="common.generalInfomation" />}
          key="1"
        >
          <ContentTab1 workflowDetail={workflowDetail} />
        </Tabs.TabPane>
        <Tabs.TabPane
          tab={<IntlMessages id="common.detailInfomation" />}
          key="2"
        >
          <ContentTab2 dataSource={dataSource} columns={columns} />
        </Tabs.TabPane>
      </AppTabs>
    </>
  );
};

export default WorkFlowDetail;

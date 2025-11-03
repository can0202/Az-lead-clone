import { Col, Row, Skeleton, Tabs, Tooltip } from 'antd';
import React, { useState } from 'react';

import AppTypo from 'components/atoms/AppTypo';
import IntlMessages from '@crema/utility/IntlMessages';
import AppNotFound from 'components/molecules/AppNotFound';
import FileAttachmentDisplay from 'components/molecules/FileAttachmentsDisplay';
import AppTable from 'components/atoms/AppTable';
import AppText from 'components/atoms/AppText';
import AppLoader from '@crema/components/AppLoader';
import AppTabs from 'components/atoms/AppTabs';

import useProjectDetail from './useProjectDetail';
import ContentTab1 from './ContentTab1';
import ContentTab2 from './ContentTab2';

type PropsTypes = {
  projectCode: string;
};

const ProjectDetail = (props: PropsTypes) => {
  const { projectCode } = props;
  const { loading, columns, projectDetail, dataSource } =
    useProjectDetail(projectCode);

  const [activeValue, setActiveValue] = useState('1');
  const handleChange = (e: string) => {
    setActiveValue(e);
  };

  if (loading) return <AppLoader />;
  return (
    <>
      <AppTabs
        defaultActiveKey={activeValue}
        onChange={handleChange}
        destroyInactiveTabPane
      >
        <Tabs.TabPane
          tab={<IntlMessages id="common.generalInfomation" />}
          key="1"
        >
          <ContentTab1
            projectDetail={projectDetail}
            activeValue={activeValue}
          />
        </Tabs.TabPane>
        <Tabs.TabPane
          tab={<IntlMessages id="common.informationOfParticipatingPersonnel" />}
          key="2"
        >
          <ContentTab2 dataSource={dataSource} columns={columns} />
        </Tabs.TabPane>
      </AppTabs>
    </>
  );
};

export default ProjectDetail;

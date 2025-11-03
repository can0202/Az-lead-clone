import { Col, Row, Tooltip } from 'antd';
import React, { useEffect, useState } from 'react';

import IntlMessages from '@crema/utility/IntlMessages';
import AppTypo from 'components/atoms/AppTypo';
import FileAttachmentDisplay from 'components/molecules/FileAttachmentsDisplay';
import DescriptionDisplay from 'components/molecules/DescriptionDisplay';
import RowDisplayV2 from 'components/molecules/RowDisplayV2';

import styles from '../style.module.scss';

type PropsTypes = {
  activeValue: string;
  projectDetail: any;
};

const ContentTab1 = (props: PropsTypes) => {
  const { projectDetail, activeValue } = props;
  const [loading, setLoading] = useState(false);

  return (
    <div
      style={{
        height: '100%',
        overflow: 'auto',
        overflowX: 'hidden',
        paddingRight: '8px',
      }}
    >
      <Row gutter={[16, 16]}>
        <Col xs={24}>
          <RowDisplayV2
            responsiveType="basic"
            labelId="common.nameProject"
            valueId={projectDetail?.name}
            ellipsis={true}
            divider={true}
          />
        </Col>

        <Col xs={24}>
          <RowDisplayV2
            responsiveType="basic"
            labelId="common.workflow"
            valueId={projectDetail?.workflow?.name}
            ellipsis={true}
            divider={true}
          />
        </Col>

        <Col xs={24}>
          <RowDisplayV2
            responsiveType="basic"
            labelId="common.startDate"
            valueId={projectDetail?.startDate}
            ellipsis={true}
            divider={true}
          />
        </Col>

        <Col xs={24}>
          <RowDisplayV2
            responsiveType="basic"
            labelId="common.endDate"
            valueId={projectDetail?.endDate}
            ellipsis={true}
            divider={true}
          />
        </Col>

        <Col xs={24}>
          <DescriptionDisplay
            description={projectDetail?.description}
            isHtml={false}
          />
        </Col>

        <Col xs={24}>
          <FileAttachmentDisplay
            fileAttachments={projectDetail?.fileAttachments}
          />
        </Col>
      </Row>
    </div>
  );
};

export default ContentTab1;

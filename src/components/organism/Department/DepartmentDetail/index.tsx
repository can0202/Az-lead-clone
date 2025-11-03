import { Col, Row, Tooltip } from 'antd';
import React from 'react';

import IntlMessages from '@crema/utility/IntlMessages';
import AppTypo from 'components/atoms/AppTypo';
import RowDisplayV2 from 'components/molecules/RowDisplayV2';
import DescriptionDisplay from 'components/molecules/DescriptionDisplay';
import AppLoader from '@crema/components/AppLoader';

import useDepartmentDetail from './useDepartmentDetail';
type PropsTypes = {
  info: any;
};
const DepartmentModalDetail = (props: PropsTypes) => {
  const { info } = props;
  const { employee, position, deparmentDetail, loading } =
    useDepartmentDetail(info);
  if (loading) return <AppLoader />;
  return (
    <Row gutter={[0, 12]}>
      <Col xs={24}>
        <RowDisplayV2
          responsiveType="basic"
          labelId="common.departmentName"
          valueId={deparmentDetail?.name}
          ellipsis={true}
          divider={true}
        />
      </Col>
      <Col xs={24}>
        <RowDisplayV2
          responsiveType="basic"
          labelId="common.managementPersonnel"
          valueId={employee?.name}
          ellipsis={true}
          divider={true}
        />
      </Col>
      <Col xs={24}>
        <RowDisplayV2
          responsiveType="basic"
          labelId="common.position"
          valueId={position?.name}
          ellipsis={true}
          divider={true}
        />
      </Col>
      <Col xs={24}>
        <DescriptionDisplay description={deparmentDetail?.description} />
      </Col>
    </Row>
  );
};

export default DepartmentModalDetail;

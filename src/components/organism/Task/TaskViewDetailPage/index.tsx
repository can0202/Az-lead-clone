'use client';
import { Col, Row } from 'antd';
import React, { memo } from 'react';

import AppBreadcrumb from 'components/molecules/AppBreadcrumb';
import AppCollapse from 'components/atoms/AppCollapse';
import AppControlAction from 'components/atoms/AppControlAction';
import AppLoader from '@crema/components/AppLoader';
import AppButton from 'components/atoms/AppButton';
import { initialUrl } from 'shared/constants/AppConst';
import AppTitleLable from 'components/atoms/AppTitleLable';
import IntlMessages from '@crema/utility/IntlMessages';
import { API_RESPONSE_CODE } from 'shared/constants/AppVariables';
import ErrorResponse from 'components/molecules/ErrorResponse';

import styles from './style.module.scss';
import useTaskViewDetail from './useTaskViewDetail';

type PropsTypes = {
  record: any;
  setModalInfo?: (data: any) => void;
  setHasAction?: (data: boolean) => void;
};

const TaskViewDetailPage = (props: PropsTypes) => {
  const { record, setModalInfo, setHasAction } = props;
  const { res, isLoading, itemsCollapse, itemsCollapseRight, itemsBreadcrumb } =
    useTaskViewDetail(record, setModalInfo, setHasAction);

  if (isLoading) return <AppLoader />;

  if ((res?.code != API_RESPONSE_CODE.SUCCESS || res?.subCode) && !isLoading) {
    return <ErrorResponse data={res} />;
  }
  return (
    <Row className={styles.container}>
      <Col xs={24} className={styles.header_title}>
        <AppTitleLable title={'common.taskInfo'} recordTitle={record?.code} />
      </Col>
      <Col xs={24} md={24} lg={15} className={styles.left_content}>
        <Row gutter={[0, 16]}>
          {itemsBreadcrumb?.length > 0 && (
            <Col xs={24}>
              <AppBreadcrumb
                separator={<AppControlAction variant="arrowRight" />}
                items={itemsBreadcrumb}
              />
            </Col>
          )}

          <Col xs={24}>
            <AppCollapse items={itemsCollapse} defaultActiveKey={[1, 2]} />
          </Col>
        </Row>
      </Col>
      <Col xs={24} md={24} lg={9} className={styles.right_content}>
        <AppCollapse items={itemsCollapseRight} defaultActiveKey={[3, 4]} />
      </Col>
      <Col xs={24} className={styles.footer_container}>
        <AppButton type="primary" href={initialUrl}>
          <IntlMessages id="common.backHome" />
        </AppButton>
      </Col>
    </Row>
  );
};

export default memo(TaskViewDetailPage);

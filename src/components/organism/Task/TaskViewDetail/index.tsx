'use client';
import React, { memo } from 'react';
import { Col, Row } from 'antd';

import AppCollapse from 'components/atoms/AppCollapse';
import AppBreadcrumb from 'components/molecules/AppBreadcrumb';
import ErrorResponse from 'components/molecules/ErrorResponse';
import AppControlAction from 'components/atoms/AppControlAction';
import { API_RESPONSE_CODE } from 'shared/constants/AppVariables';
import AppModalV3, { AppModalProps } from 'components/molecules/AppModalV3';
import AppLoader from '@crema/components/AppLoader';

import useTaskViewDetail from './useTaskViewDetail';
import styles from './style.module.scss';

type PropsTypes = {
  record: any;
  setModalInfo?: (data: AppModalProps) => void;
  setHasAction?: (data: boolean) => void;
};

const TaskViewDetail = (props: PropsTypes) => {
  const { record, setModalInfo, setHasAction } = props;
  const {
    res,
    isLoading,
    itemsCollapse,
    itemsCollapseRight,
    itemsBreadcrumb,
    modalProps,
  } = useTaskViewDetail(record, setModalInfo, setHasAction);
  if (isLoading) return <AppLoader />;

  if ((res?.code != API_RESPONSE_CODE.SUCCESS || res?.subCode) && !isLoading) {
    return <ErrorResponse data={res} />;
  }

  return (
    <>
      <Row
        gutter={[16, 16]}
        className={styles.collapse_customer}
        hidden={isLoading}
      >
        <Col xs={24} md={24} lg={15} className={styles.left_content}>
          <Row gutter={[10, 0]}>
            {itemsBreadcrumb?.length > 0 && (
              <Col xs={24} style={{ marginBottom: '24px' }}>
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
      </Row>
      <AppModalV3 {...modalProps} />
    </>
  );
};

export default memo(TaskViewDetail);

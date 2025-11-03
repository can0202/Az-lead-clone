'use client';
import { Col, Flex, Image, Row, Skeleton, Space } from 'antd';
import { useEffect, useRef, useState } from 'react';
import { useDispatch } from 'react-redux';
import styled from 'styled-components';

import AppText from 'components/atoms/AppText';
import { onGetEmployeeVerificationDetail } from 'redux/actions/Auth';
import IntlMessages from '@crema/utility/IntlMessages';
import CatImg from 'assets/employees/meo.jpg';
import AppTypo from 'components/atoms/AppTypo';
import { AttachmentType } from 'shared/constants/AppVariables';
import AppLoader from '@crema/components/AppLoader';

import styles from './styles.module.scss';
import AccountAuthentication from '../AccountAuthentication';

const SkeletonStyled = styled(Skeleton)`
  .ant-skeleton-title {
    margin: 0 !important;
  }
  .ant-skeleton-title {
    width: 100px !important;
  }
  .ant-skeleton-content {
    display: flex;
    justify-content: flex-end;
  }
`;

type EmployeeApprovalProps = {
  record: any;
};
const EmployeeApproval = (props: EmployeeApprovalProps) => {
  const { record } = props;
  const dispatch = useDispatch();
  const [employee, setEmployee] = useState<any>(null);
  const [loading, setLoading] = useState<boolean>(false);
  useEffect(() => {
    const fetchEmployeeVerificationDetail = async () => {
      setLoading(true);
      const code = record?.code;
      const res: any = await dispatch(onGetEmployeeVerificationDetail(code));
      setEmployee(res);
      setLoading(false);
    };
    fetchEmployeeVerificationDetail();
  }, [record]);

  if (loading) return <AppLoader />;

  return (
    <Row gutter={[0, 16]}>
      <Col xs={24}>
        <AppTypo variant="p-md-med">Thông tin đăng ký</AppTypo>
      </Col>
      <Col xs={24}>
        <Space
          direction="vertical"
          size={10}
          className={styles.employee_approval_space}
        >
          <Flex justify="space-between">
            <span className={styles.label}>
              <IntlMessages id="common.fullName" />
            </span>
            {loading ? (
              <SkeletonStyled
                active
                paragraph={{ rows: 0 }}
                style={{ width: 200 }}
              />
            ) : (
              <AppText>{employee?.name ?? '-'}</AppText>
            )}
          </Flex>
          <Flex justify="space-between">
            <span className={styles.label}>
              <IntlMessages id="common.email" />
            </span>
            {loading ? (
              <SkeletonStyled
                active
                paragraph={{ rows: 0 }}
                style={{ width: 200 }}
              />
            ) : (
              <AppText>{employee?.email ?? '-'}</AppText>
            )}
          </Flex>
          <Flex justify="space-between">
            <span className={styles.label}>
              <IntlMessages id="common.dateOfBirth" />
            </span>
            {loading ? (
              <SkeletonStyled
                active
                paragraph={{ rows: 0 }}
                style={{ width: 200 }}
              />
            ) : (
              <AppText>{employee?.birthday ?? '-'}</AppText>
            )}
          </Flex>
          <Flex justify="space-between">
            <span className={styles.label}>
              <IntlMessages id="common.identificationNumber" />
            </span>
            {loading ? (
              <SkeletonStyled
                active
                paragraph={{ rows: 0 }}
                style={{ width: 200 }}
              />
            ) : (
              <AppText>{employee?.personalId ?? '-'}</AppText>
            )}
          </Flex>
          <Flex justify="space-between">
            <span className={styles.label}>
              <IntlMessages id="common.identificationDate" />
            </span>
            {loading ? (
              <SkeletonStyled
                active
                paragraph={{ rows: 0 }}
                style={{ width: 200 }}
              />
            ) : (
              <AppText>{employee?.createdDatePersonalId ?? '-'}</AppText>
            )}
          </Flex>
          <Flex justify="space-between">
            <span className={styles.label}>
              <IntlMessages id="common.dateOfSendingIdentificationInformation" />
            </span>
            {loading ? (
              <SkeletonStyled
                active
                paragraph={{ rows: 0 }}
                style={{ width: 200 }}
              />
            ) : (
              <AppText>{employee?.verificationSubmitDate ?? '-'}</AppText>
            )}
          </Flex>
        </Space>
      </Col>
      <Col xs={24}>
        <AccountAuthentication record={employee} />
      </Col>
    </Row>
  );
};

export default EmployeeApproval;

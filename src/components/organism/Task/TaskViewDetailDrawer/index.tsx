import { Col, Row, Tooltip } from 'antd';
import React, { useEffect, useState } from 'react';
import { useDispatch } from 'react-redux';

import IntlMessages from '@crema/utility/IntlMessages';
import AppCheckbox from 'components/atoms/AppCheckbox';
import AppParagraph from 'components/atoms/AppPharagraph';
import AppTag from 'components/atoms/AppTag';
import AppText from 'components/atoms/AppText';
import AppTypo from 'components/atoms/AppTypo';
import DescriptionDisplay from 'components/molecules/DescriptionDisplay';
import ErrorResponse from 'components/molecules/ErrorResponse';
import FileAttachmentDisplay from 'components/molecules/FileAttachmentsDisplay';
import { onGetTasksDetail } from 'redux/actions/Task';
import { API_RESPONSE_CODE } from 'shared/constants/AppVariables';
import { APIResponse } from 'types/models/Common';
import AvatarGroupDisplay from 'components/molecules/AvatarGroupDisplay';
import AppLoader from '@crema/components/AppLoader';
import RowDividerDisplay from 'components/molecules/RowDividerDisplay';

type PropsTypes = {
  record: any;
};

const TaskViewDetailDrawer = (props: PropsTypes) => {
  const { record } = props;
  const dispatch = useDispatch();
  const [loading, setLoading] = useState<boolean>(false);
  const [workRelated, setWorkRelated] = useState<any>({});
  const [res, setRes] = useState<APIResponse>();

  const fetchTaskDetails = async (code: string) => {
    if (!code) {
      return;
    }
    setLoading(true);
    const res: any = await dispatch(onGetTasksDetail(code));
    const data = res?.data;
    setRes(res);
    setWorkRelated(data);
    setLoading(false);
  };

  useEffect(() => {
    const code = record?.code;
    fetchTaskDetails(code);
  }, [record]);

  if ((res?.code != API_RESPONSE_CODE.SUCCESS || res?.subCode) && !loading) {
    return <ErrorResponse data={res} />;
  }

  console.log('workRelated?.inventories', workRelated?.inventories);

  return (
    <>
      {loading && <AppLoader />}
      <Row gutter={[0, 24]} hidden={loading}>
        <Col xs={24}>
          <AppTypo variant="h4">I. Thông tin chung</AppTypo>
        </Col>
        <Col xs={24}>
          <Row gutter={[12, 12]}>
            <Col xs={24} md={12}>
              <RowDividerDisplay
                labelId={'common.taskName'}
                valueId={workRelated?.name}
              />
            </Col>
            <Col xs={24} md={12}>
              <RowDividerDisplay
                labelId={'common.project'}
                valueId={workRelated?.project?.name}
              />
            </Col>
            <Col xs={24} md={12}>
              <RowDividerDisplay
                labelId="common.status"
                valueId={workRelated?.workflowStatus?.name}
                isTag={true}
                color={workRelated?.workflowStatus?.color}
              />
            </Col>
            <Col xs={24} md={12}>
              <RowDividerDisplay
                labelId="common.parentTask"
                valueId={workRelated?.parent?.name}
              />
            </Col>
            <Col xs={24} md={12}>
              <RowDividerDisplay
                labelId="common.startDate"
                valueId={workRelated?.startDate}
              />
            </Col>
            <Col xs={24} md={12}>
              <RowDividerDisplay
                labelId="common.endDate"
                valueId={workRelated?.endDate}
              />
            </Col>
            <Col xs={24} md={12}>
              <Row className="col_item">
                <Col xs={10}>
                  <AppText type="secondary" ellipsis>
                    <IntlMessages id="common.progress" />
                  </AppText>
                </Col>
                <Col xs={14}>
                  <Tooltip title={`${workRelated?.progress ?? 0} %`}>
                    <AppParagraph ellipsis style={{ textAlign: 'right' }}>
                      {workRelated?.progress ? workRelated?.progress : '0'} %
                    </AppParagraph>
                  </Tooltip>
                </Col>
              </Row>
            </Col>
            <Col xs={24} md={12}>
              <Row className="col_item">
                <Col xs={10}>
                  <AppText type="secondary" ellipsis>
                    <IntlMessages id="common.priority" />
                  </AppText>
                </Col>
                <Col xs={14} style={{ textAlign: 'right' }}>
                  <Tooltip title={workRelated?.priority?.name}>
                    {workRelated?.priority?.name ? (
                      <AppTag
                        color={workRelated?.priority?.color ?? 'bdbdbd'}
                        title={workRelated?.priority?.name}
                      />
                    ) : (
                      '-'
                    )}
                  </Tooltip>
                </Col>
              </Row>
            </Col>
            <Col xs={24} md={12}>
              <RowDividerDisplay
                labelId="common.jobType"
                valueId={workRelated?.jobType?.name}
              />
            </Col>
            <Col xs={24} md={12}>
              <Row className="col_item">
                <Col xs={10}>
                  <AppText type="secondary" ellipsis>
                    <IntlMessages id="common.relatedInventories" />
                  </AppText>
                </Col>
                <Col
                  xs={14}
                  className="col_right"
                  style={{ textAlign: 'right' }}
                >
                  <Tooltip
                    style={{
                      alignItems: 'center',
                      overflow: 'hidden',
                    }}
                    className="limit-text limit-text-1"
                    title={workRelated?.inventories
                      ?.map((item: any, index: number) => {
                        return (
                          item?.name || `${item?.code} - ${item?.productCode}`
                        );
                      })
                      .join(', ')}
                  >
                    {workRelated?.inventories?.map(
                      (item: any, index: number) => {
                        return (
                          <AppTag
                            key={index}
                            title={
                              item?.name ||
                              `${item?.code} - ${item?.productCode}`
                            }
                            color={item?.color}
                          />
                        );
                      },
                    )}
                  </Tooltip>
                  {/* <AppTagCustome
                    items={workRelated?.inventories?.map(
                      (item: any) =>
                        item?.name || `${item?.code} - ${item?.productCode}`,
                    )}
                  /> */}
                </Col>
              </Row>
            </Col>

            <Col xs={24} md={12}>
              <Row className="col_item">
                <Col xs={14}>
                  <AppText type="secondary" ellipsis>
                    <IntlMessages id="common.relatedCustomers" />
                  </AppText>
                </Col>
                <Col xs={10} style={{ textAlign: 'right' }}>
                  <Tooltip
                    style={{
                      alignItems: 'center',
                      overflow: 'hidden',
                    }}
                    className="limit-text limit-text-1"
                    title={workRelated?.customers
                      ?.map((item: any, index: number) => {
                        return item?.name || item?.code;
                      })
                      .join(', ')}
                  >
                    {workRelated?.customers?.map((item: any, index: number) => {
                      return (
                        <AppTag
                          key={index}
                          title={item?.name || item?.code}
                          color={item?.color}
                        />
                      );
                    })}
                  </Tooltip>
                </Col>
              </Row>
            </Col>

            <Col xs={24} md={12}>
              <Row className="col_item">
                <Col xs={10}>
                  <AppText type="secondary" ellipsis>
                    <IntlMessages id="common.deliveryDate" />
                  </AppText>
                </Col>
                <Col xs={14}>
                  <Tooltip title={workRelated?.createdDate}>
                    <AppParagraph ellipsis style={{ textAlign: 'right' }}>
                      {workRelated?.createdDate
                        ? workRelated?.createdDate
                        : '-'}
                    </AppParagraph>
                  </Tooltip>
                </Col>
              </Row>
            </Col>
          </Row>
        </Col>
        {/* Mô tả */}
        <Col xs={24}>
          <DescriptionDisplay description={workRelated?.description} />
        </Col>
        {/* File đính kèm */}
        <Col xs={24}>
          <FileAttachmentDisplay
            fileAttachments={workRelated?.fileAttachments || []}
          />
        </Col>
        {/* Công việc */}
        <Col xs={24}>
          <AppTypo variant="h4">II. Thực hiện công việc</AppTypo>
        </Col>
        <Col xs={24}>
          <Row gutter={[0, 12]}>
            <Col xs={24}>
              <Row className="col_item1" align={'middle'}>
                <Col xs={12}>
                  <AppText type="secondary" ellipsis>
                    <IntlMessages id="common.jobAssigner" />
                  </AppText>
                </Col>
                <Col
                  flex={'auto'}
                  style={{ display: 'flex', justifyContent: 'flex-end' }}
                >
                  {workRelated?.createdBy ? (
                    <AvatarGroupDisplay items={[workRelated?.createdBy]} />
                  ) : (
                    '-'
                  )}
                </Col>
              </Row>
            </Col>
            <Col xs={24}>
              <Row className="col_item1" align={'middle'}>
                <Col xs={12}>
                  <AppText type="secondary" ellipsis>
                    <IntlMessages id="common.assignees" />
                  </AppText>
                </Col>
                <Col
                  flex={'auto'}
                  style={{ display: 'flex', justifyContent: 'flex-end' }}
                >
                  {workRelated?.assignees?.length > 0 ? (
                    <AvatarGroupDisplay items={workRelated?.assignees || []} />
                  ) : (
                    '-'
                  )}
                </Col>
              </Row>
            </Col>

            <Col xs={24}>
              <Row className="col_item1" align={'middle'}>
                <Col xs={12}>
                  <AppText type="secondary" ellipsis>
                    <IntlMessages id="common.reporters" />
                  </AppText>
                </Col>
                <Col
                  flex={'auto'}
                  style={{ display: 'flex', justifyContent: 'flex-end' }}
                >
                  {workRelated?.reporters?.length > 0 ? (
                    <AvatarGroupDisplay items={workRelated?.reporters || []} />
                  ) : (
                    '-'
                  )}
                </Col>
              </Row>
            </Col>

            <Col xs={24}>
              <Row className="col_item1" gutter={[0, 10]} align={'middle'}>
                <Col xs={24}>
                  <AppCheckbox
                    checked={workRelated?.specialStaffInCharges?.length > 0}
                    disabled
                  >
                    <IntlMessages id="common.limitAccessCusotmerInformation" />
                  </AppCheckbox>
                </Col>
                <Col xs={24}>
                  <Row>
                    <Col xs={12}>
                      <AppText type="secondary" ellipsis>
                        <IntlMessages id="common.limitWhoCanAccessWorkInformation" />
                      </AppText>
                    </Col>
                    <Col
                      flex={'auto'}
                      style={{ display: 'flex', justifyContent: 'flex-end' }}
                    >
                      {workRelated?.specialStaffInCharges?.length > 0 ? (
                        <AvatarGroupDisplay
                          items={workRelated?.specialStaffInCharges || []}
                        />
                      ) : (
                        '-'
                      )}
                    </Col>
                  </Row>
                </Col>
              </Row>
            </Col>
            <Col xs={24}>
              <Row>
                <Col xs={12}>
                  <AppText type="secondary" ellipsis>
                    <IntlMessages id="common.specialStaffInChargesExtra" />
                  </AppText>
                </Col>
                <Col
                  flex={'auto'}
                  style={{ display: 'flex', justifyContent: 'flex-end' }}
                >
                  {workRelated?.specialStaffInChargesExtra?.length > 0 ? (
                    <AvatarGroupDisplay
                      items={workRelated?.specialStaffInChargesExtra || []}
                    />
                  ) : (
                    '-'
                  )}
                </Col>
              </Row>
            </Col>
          </Row>
        </Col>
      </Row>
    </>
  );
};

export default TaskViewDetailDrawer;

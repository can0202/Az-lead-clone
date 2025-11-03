import { Col, Row, Tooltip } from 'antd';
import React from 'react';

import IntlMessages from '@crema/utility/IntlMessages';
import AppCheckbox from 'components/atoms/AppCheckbox';
import AppItemFileView from 'components/atoms/AppItemFileView';
import AppParagraph from 'components/atoms/AppPharagraph';
import AppTag from 'components/atoms/AppTag';
import AppText from 'components/atoms/AppText';
import AppTypo from 'components/atoms/AppTypo';
import EmployeeGroupDisplay from 'components/molecules/EmployeeGroupDisplay';

type PropsTypes = {
  workRelated: any;
};

const GeneralInfo = (props: PropsTypes) => {
  const { workRelated } = props;

  return (
    <>
      <Row gutter={[10, 10]}>
        <Col xs={24}>
          <AppTypo variant="h4">I. Thông tin chung</AppTypo>
        </Col>
        <Col xs={24} md={12}>
          <Row className="col_item">
            <Col xs={10}>
              <AppText type="secondary" ellipsis>
                <IntlMessages id="common.taskName" />
              </AppText>
            </Col>
            <Col xs={14}>
              <Tooltip title={workRelated?.name}>
                <AppParagraph ellipsis>
                  {workRelated?.name ? workRelated?.name : '-'}
                </AppParagraph>
              </Tooltip>
            </Col>
          </Row>
        </Col>
        <Col xs={24} md={12}>
          <Row className="col_item">
            <Col xs={10}>
              <AppText type="secondary" ellipsis>
                <IntlMessages id="common.project" />
              </AppText>
            </Col>
            <Col xs={14} className="col_right">
              <Tooltip title={workRelated?.project?.name}>
                <AppParagraph ellipsis>
                  {workRelated?.project?.name
                    ? workRelated?.project?.name
                    : '-'}
                </AppParagraph>
              </Tooltip>
            </Col>
          </Row>
        </Col>
        <Col xs={24} md={12}>
          <Row className="col_item">
            <Col xs={10}>
              <AppText type="secondary" ellipsis>
                <IntlMessages id="common.status" />
              </AppText>
            </Col>
            <Col xs={14}>
              <AppTag
                color={workRelated?.workflowStatus?.color ?? 'bdbdbd'}
                title={
                  workRelated?.workflowStatus?.name
                    ? workRelated?.workflowStatus?.name
                    : '-'
                }
              />
            </Col>
          </Row>
        </Col>
        <Col xs={24} md={12}>
          <Row className="col_item">
            <Col xs={10}>
              <AppText type="secondary" ellipsis>
                <IntlMessages id="common.parentTask" />
              </AppText>
            </Col>
            <Col xs={14}>
              <Tooltip title={workRelated?.parent?.name}>
                <AppParagraph ellipsis>
                  {workRelated?.parent?.name ? workRelated?.parent?.name : '-'}
                </AppParagraph>
              </Tooltip>
            </Col>
          </Row>
        </Col>
        <Col xs={24} md={12}>
          <Row className="col_item">
            <Col xs={10}>
              <AppText type="secondary" ellipsis>
                <IntlMessages id="common.startDate" />
              </AppText>
            </Col>
            <Col xs={14}>
              <Tooltip title={workRelated?.startDate}>
                <AppParagraph ellipsis>
                  {workRelated?.startDate ? workRelated?.startDate : '-'}
                </AppParagraph>
              </Tooltip>
            </Col>
          </Row>
        </Col>
        <Col xs={24} md={12}>
          <Row className="col_item">
            <Col xs={10}>
              <AppText type="secondary" ellipsis>
                <IntlMessages id="common.endDate" />
              </AppText>
            </Col>

            <Col xs={14}>
              <Tooltip title={workRelated?.endDate}>
                <AppParagraph ellipsis>
                  {workRelated?.endDate ? workRelated?.endDate : '-'}
                </AppParagraph>
              </Tooltip>
            </Col>
          </Row>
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
                <AppParagraph ellipsis>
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
            <Col xs={14}>
              <Tooltip title={workRelated?.priority?.name}>
                <AppParagraph ellipsis>
                  {workRelated?.priority?.name
                    ? workRelated?.priority?.name
                    : '-'}
                </AppParagraph>
              </Tooltip>
            </Col>
          </Row>
        </Col>
        <Col xs={24} md={12}>
          <Row className="col_item">
            <Col xs={10}>
              <AppText type="secondary" ellipsis>
                <IntlMessages id="common.jobType" />
              </AppText>
            </Col>
            <Col xs={14}>
              <Tooltip title={workRelated?.jobType?.name}>
                <AppParagraph ellipsis>
                  {workRelated?.jobType?.name
                    ? workRelated?.jobType?.name
                    : '-'}
                </AppParagraph>
              </Tooltip>
            </Col>
          </Row>
        </Col>
        <Col xs={24} md={12}>
          <Row className="col_item">
            <Col xs={10}>
              <AppText type="secondary" ellipsis>
                <IntlMessages id="common.relatedInventories" />
              </AppText>
            </Col>
            <Col xs={14} className="col_right">
              <Tooltip
                title={workRelated?.inventories
                  ?.map((item: any) => item?.name || item?.code)
                  .join(', ')}
              >
                <AppParagraph ellipsis>
                  {workRelated?.inventories &&
                  workRelated?.inventories?.length > 0
                    ? workRelated?.inventories
                        .map((item: any) => item?.name || item?.code)
                        .join(', ')
                    : '-'}
                </AppParagraph>
              </Tooltip>
            </Col>
          </Row>
        </Col>
        <Col xs={24} md={12}>
          <Row className="col_item">
            <Col xs={10}>
              <AppText type="secondary" ellipsis>
                <IntlMessages id="common.relatedCustomers" />
              </AppText>
            </Col>
            <Col xs={14}>
              <Tooltip
                title={workRelated?.customers
                  ?.map((item: any) => item?.name || item?.code)
                  .join(', ')}
              >
                <AppParagraph ellipsis>
                  {workRelated?.customers?.length > 0
                    ? workRelated?.customers
                        .map((item: any) => item?.name || item?.code)
                        .join(', ')
                    : '-'}
                </AppParagraph>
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
                <AppParagraph ellipsis>
                  {workRelated?.createdDate ? workRelated?.createdDate : '-'}
                </AppParagraph>
              </Tooltip>
            </Col>
          </Row>
        </Col>
        {/* Mô tả */}
        <Col xs={24}>
          <Row gutter={[0, 10]}>
            <Col xs={24}>
              <AppTypo variant="h5">
                <IntlMessages id="common.description" />
              </AppTypo>
            </Col>
            <Col xs={24}>
              {workRelated?.description?.repace(/<br\/>/g, '') ? (
                <div
                  dangerouslySetInnerHTML={{
                    __html: workRelated?.description,
                  }}
                />
              ) : (
                <AppText type="secondary">
                  <IntlMessages id="common.notDescription" />
                </AppText>
              )}
            </Col>
          </Row>
        </Col>
        {/* File đính kèm */}
        <Col xs={24}>
          <Row>
            <Col xs={24}>
              <Row gutter={[0, 10]}>
                <Col xs={24}>
                  <AppTypo variant="h5">
                    <IntlMessages id="common.attachedFiles" />
                  </AppTypo>
                </Col>
                <Col xs={24}>
                  <AppItemFileView
                    fileList={workRelated?.fileAttachments}
                    // handleRemoveFile={}
                  />
                </Col>
              </Row>
            </Col>
          </Row>
        </Col>
        {/* Công việc */}
        <Col xs={24}>
          <AppTypo variant="h4">II. Thực hiện công việc</AppTypo>
        </Col>
        <Col xs={24}>
          <Row className="col_item1">
            <Col xs={24} md={6}>
              <AppText type="secondary" ellipsis>
                <IntlMessages id="common.jobAssigner" />
              </AppText>
            </Col>
            <Col xs={24} md={18}>
              <EmployeeGroupDisplay items={[workRelated?.createdBy]} />
            </Col>
          </Row>
        </Col>
        <Col xs={24}>
          <Row className="col_item1">
            <Col xs={24} md={6}>
              <AppText type="secondary" ellipsis>
                <IntlMessages id="common.assignees" />
              </AppText>
            </Col>
            <Col xs={24} md={18}>
              <EmployeeGroupDisplay items={workRelated?.assignees || []} />
            </Col>
          </Row>
        </Col>
        <Col xs={24}>
          <Row className="col_item1">
            <Col xs={24} md={6}>
              <AppText type="secondary" ellipsis>
                <IntlMessages id="common.reporters" />
              </AppText>
            </Col>
            <Col xs={24} md={18}>
              <EmployeeGroupDisplay items={workRelated?.reporters || []} />
            </Col>
          </Row>
        </Col>
        <Col xs={24}>
          <Row className="col_item1" gutter={[0, 10]}>
            <Col xs={24}>
              <AppCheckbox
                checked={workRelated?.specialStaffInCharges?.length > 0}
                disabled
              >
                <IntlMessages id={'common.limitAccessCusotmerInformation'} />
              </AppCheckbox>
            </Col>
            <Col xs={24}>
              <AppText type="secondary" ellipsis>
                <IntlMessages id="common.limitWhoCanAccessWorkInformation" />
              </AppText>
              <EmployeeGroupDisplay
                items={workRelated?.specialStaffInCharges || []}
              />
            </Col>
          </Row>
        </Col>
        <Col xs={24}>
          <Row>
            <Col xs={24}>
              <AppText type="secondary" ellipsis>
                <IntlMessages id="common.specialStaffInChargesExtra" />
              </AppText>
              <EmployeeGroupDisplay
                items={workRelated?.specialStaffInChargesExtra || []}
              />
            </Col>
          </Row>
        </Col>
      </Row>
    </>
  );
};

export default GeneralInfo;

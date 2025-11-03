import { Col, Row } from 'antd';
import React from 'react';
import { useDispatch } from 'react-redux';

import IntlMessages from '@crema/utility/IntlMessages';
import FileRender from 'components/atoms/FileRender';
import AppText from 'components/atoms/AppText';
import { onDownloadFile } from 'redux/actions/Files';
import RowDividerDisplay from 'components/molecules/RowDividerDisplay';
import DescriptionDisplay from 'components/molecules/DescriptionDisplay';

import styles from '../../style.module.scss';

type PropsTypes = {
  dataCustomerInfo: any;
};

const CustomerWorkPerform = (props: PropsTypes) => {
  const { dataCustomerInfo } = props;
  const dispatch = useDispatch();

  const customerDetails = [];
  dataCustomerInfo?.customerDetails?.forEach((item: any) => {
    if (item?.configProperty?.sectionInForm === '3') {
      customerDetails?.push({
        configProperty: item?.configProperty,
        value: item?.value,
      });
    }
  });

  const handleDownloadFile = async (item: any) => {
    const fileId = item?.id;
    const res: any = await dispatch(onDownloadFile(fileId));
    if (res) {
      const fileName = item?.fileName;
      const url = window.URL.createObjectURL(new Blob([res.data]));
      const link = document.createElement('a');
      link.href = url;
      link.setAttribute('download', `${fileName}`);
      document.body.appendChild(link);
      link.click();
    }
  };

  return (
    <Row gutter={[0, 24]} style={{ marginBottom: '24px' }}>
      <Col xs={24}>
        <Row gutter={[16, 16]}>
          <Col xs={24}>
            <RowDividerDisplay
              labelId={'common.customerSource'}
              valueId={dataCustomerInfo?.customerSource?.name}
              isTag={dataCustomerInfo?.customerSource?.name ? true : false}
            />
          </Col>
          <Col xs={24}>
            <RowDividerDisplay
              labelId={'common.customerGroup'}
              valueId={dataCustomerInfo?.customerGroup?.name}
              isTag={dataCustomerInfo?.customerGroup?.name ? true : false}
            />
          </Col>

          {dataCustomerInfo &&
            customerDetails?.map((item: any, index) => {
              return (
                <Col xs={24} key={index}>
                  <RowDividerDisplay
                    labelId={item?.configProperty?.name}
                    valueId={item?.value}
                  />
                </Col>
              );
            })}
        </Row>
      </Col>
      <Col xs={24}>
        <Row gutter={[0, 8]}>
          <Col xs={24}>
            <AppText ellipsis strong>
              <IntlMessages id="common.attachedFiles" />
            </AppText>
          </Col>
          <Col xs={24}>
            {dataCustomerInfo?.fileAttachments?.length > 0 ? (
              <Row gutter={[0, 12]} className={styles.file_attachments}>
                {dataCustomerInfo?.fileAttachments?.map(
                  (item: any, index: any) => {
                    const fileName = item?.fileName ?? '';
                    return (
                      <Col xs={24} key={index}>
                        <a
                          className="item"
                          onClick={() => handleDownloadFile(item)}
                        >
                          <FileRender fileName={fileName} />
                        </a>
                      </Col>
                    );
                  },
                )}
              </Row>
            ) : (
              <AppText ellipsis type="secondary">
                Chưa có tệp đính kèm
              </AppText>
            )}
          </Col>
        </Row>
      </Col>

      <Col xs={24}>
        <DescriptionDisplay
          description={dataCustomerInfo?.description}
          title={'Ghi chú'}
          isDescription={false}
        />
      </Col>
    </Row>
  );
};

export default CustomerWorkPerform;

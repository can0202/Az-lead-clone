import { Col, Image, Row } from 'antd';
import React, { useEffect, useState } from 'react';
import { useDispatch } from 'react-redux';
import ReactPlayer from 'react-player';

import IntlMessages from '@crema/utility/IntlMessages';
import { onGetInventoryDetailByCode } from 'redux/actions/Inventory';
import { AttachmentType, PropertyType } from 'shared/constants/AppVariables';
import AppText from 'components/atoms/AppText';
import RowDividerDisplay from 'components/molecules/RowDividerDisplay';
import AppLoader from '@crema/components/AppLoader';
import DescriptionDisplay from 'components/molecules/DescriptionDisplay';
import { getEmployeeInfo } from 'components/organism/Employee/EmployeeViewDetail';
import { isTikTokURL, isValidYoutubeURLVideo } from 'shared/constants/AppConst';
import ImagePreview from 'components/molecules/ImageView';

import styles from '../style.module.scss';

type PropsTypes = {
  record: any;
  activeValue: string;
  setIsLoading: any;
  isLoading: boolean;
};

const ContentTab1 = (props: PropsTypes) => {
  const dispatch = useDispatch();
  const { record, activeValue, isLoading, setIsLoading } = props;
  const [inventoryDetail, setInventoryDetail] = useState<any>({});
  const [fileAttachments, setFileAttachments] = useState<any>([]);

  useEffect(() => {
    if (activeValue === '1') {
      const fetchCustomerDetails = async (invetoryCode: string) => {
        if (!invetoryCode) return;
        setIsLoading(true);
        const res: any = await dispatch(
          onGetInventoryDetailByCode(invetoryCode, true),
        );
        const allFileAttachments: Array<any> = res?.fileAttachments || [];
        setFileAttachments(
          allFileAttachments?.filter(
            (item: any) => item?.type != AttachmentType.FILE_INVENTORY_EDITOR,
          ),
        );
        setInventoryDetail(res);
        setIsLoading(false);
      };
      const invetoryCode = record?.code;
      fetchCustomerDetails(invetoryCode);
    }
  }, [record, activeValue]);

  const videoUrl = inventoryDetail?.video;
  const isValidUrl = ReactPlayer.canPlay(videoUrl);
  const isTiktok = isTikTokURL(videoUrl);
  const avatar = fileAttachments?.find(
    (item: any) => item?.type == AttachmentType.THUMBNAIL_INVENTORY,
  );
  const images = fileAttachments?.filter(
    (item: any) => item?.type == AttachmentType.IMG_INVENTORY,
  );

  return (
    <Row
      gutter={[0, 8]}
      style={{
        width: '100%',
        height: '100%',
        minHeight: 300,
      }}
    >
      {isLoading ? (
        <AppLoader />
      ) : (
        <Col xs={24}>
          <Row gutter={[0, 24]}>
            <Col xs={24}>
              <Row gutter={[20, 8]}>
                <Col xs={24} sm={24} md={12} xl={8}>
                  <RowDividerDisplay
                    labelId="common.productCode"
                    valueId={inventoryDetail?.productCode}
                  />
                </Col>
                <Col xs={24} sm={24} md={12} xl={8}>
                  <RowDividerDisplay
                    labelId="common.realEstateName"
                    valueId={inventoryDetail?.name}
                  />
                </Col>
                <Col xs={24} sm={24} md={12} xl={8}>
                  <RowDividerDisplay
                    labelId="common.status"
                    valueId={inventoryDetail?.approveStatus?.name}
                    color={inventoryDetail?.approveStatus?.color}
                    isTag={true}
                  />
                </Col>
                <Col xs={24} sm={24} md={12} xl={8}>
                  <RowDividerDisplay
                    labelId="common.warehouse"
                    valueId={inventoryDetail?.inventoryWarehouse?.name}
                  />
                </Col>
                <Col xs={24} sm={24} md={12} xl={8}>
                  <RowDividerDisplay
                    labelId="common.price"
                    valueId={inventoryDetail?.price || 'Liên hệ'}
                  />
                </Col>
                {inventoryDetail?.inventoryDetails?.map(
                  (item: any, index: number) => {
                    const configPropertyName = item?.configProperty?.name;
                    const isList =
                      item?.configProperty?.configDataType?.code ===
                        PropertyType.TYPE_LIST ||
                      item?.configProperty?.configDataType?.code ===
                        PropertyType.TYPE_LIST_CUSTOM;
                    let configPropertyValue = item?.value;
                    if (isList) {
                      configPropertyValue = configPropertyValue
                        ?.map((x: any) => x?.name)
                        .join(', ');
                    }
                    return (
                      <Col xs={24} sm={24} md={12} xl={8} key={index}>
                        <RowDividerDisplay
                          labelId={configPropertyName}
                          valueId={configPropertyValue || '-'}
                        />
                      </Col>
                    );
                  },
                )}
              </Row>
            </Col>
            <Col xs={24}>
              <DescriptionDisplay description={inventoryDetail?.description} />
            </Col>
            <Col xs={24}>
              {/* Image */}
              <h4
                style={{
                  marginBottom: '10px',
                  fontSize: '14px',
                  fontWeight: 500,
                }}
              >
                <IntlMessages id="common.image" />
              </h4>
              <div className={styles.info_file_attachments}>
                {fileAttachments?.length > 0 ? (
                  <>
                    <Image.PreviewGroup preview={true}>
                      {avatar && (
                        <ImagePreview src={avatar?.url} isAvatar={true} />
                      )}
                      {images?.map((item: any, index: number) => {
                        return (
                          <div key={index}>
                            <ImagePreview src={item.url} />
                          </div>
                        );
                      })}
                    </Image.PreviewGroup>
                  </>
                ) : (
                  <div>
                    <AppText
                      type="secondary"
                      ellipsis
                      style={{ marginBottom: '0' }}
                    >
                      <IntlMessages id="common.notImage" />
                    </AppText>
                  </div>
                )}
              </div>
            </Col>
            <Col xs={24}>
              {/* Video */}
              <h4
                style={{
                  marginBottom: '10px',
                  fontSize: '14px',
                  fontWeight: 500,
                }}
              >
                <IntlMessages id="common.video" />
              </h4>
              {inventoryDetail?.video ? (
                <div
                  className={styles.info_video}
                  style={{ marginBottom: '10px' }}
                >
                  <Row gutter={[16, 0]} align={'middle'}>
                    {isTiktok ? (
                      <Col xs={24}>
                        <a href={inventoryDetail?.video} target="_blank">
                          {inventoryDetail?.video}
                        </a>
                      </Col>
                    ) : (
                      <Col xs={12} md={5}>
                        {isValidYoutubeURLVideo(inventoryDetail?.video) ? (
                          <>
                            {isValidUrl ? (
                              <ReactPlayer url={inventoryDetail?.video} />
                            ) : (
                              <iframe
                                width="184"
                                height="124"
                                src={inventoryDetail?.video}
                                title="Video not available"
                                frameBorder="0"
                                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                                allowFullScreen
                              />
                            )}
                          </>
                        ) : (
                          <Image
                            src="https://static.vars.vn/media/images/no-image-v6.png"
                            alt=""
                            preview={false}
                            style={{
                              borderRadius: '8px',
                              width: 184,
                              height: 124,
                            }}
                          />
                        )}
                      </Col>
                    )}
                  </Row>
                </div>
              ) : (
                <Row gutter={[12, 12]} style={{ marginBottom: '10px' }}>
                  <Col xs={24}>
                    <AppText type="secondary" ellipsis>
                      <IntlMessages id="common.notVideo" />
                    </AppText>
                  </Col>
                </Row>
              )}
            </Col>
            {inventoryDetail?.approvalHistory && (
              <Col xs={24}>
                <Row gutter={[12, 12]}>
                  <Col xs={24}>
                    <AppText strong style={{ fontSize: '16px' }}>
                      Thông tin phê duyệt
                    </AppText>
                  </Col>
                  <Col xs={24} sm={24} md={12} xl={8}>
                    <RowDividerDisplay
                      labelId="common.assignees"
                      valueId={getEmployeeInfo(
                        inventoryDetail?.approvalHistory?.createdBy,
                      )}
                    />
                  </Col>
                  <Col xs={24} sm={24} md={12} xl={8}>
                    <RowDividerDisplay
                      labelId="common.time"
                      valueId={inventoryDetail?.approvalHistory?.createdDate}
                    />
                  </Col>
                  <Col xs={24} sm={24} md={12} xl={8}>
                    <RowDividerDisplay
                      labelId="common.type"
                      valueId={inventoryDetail?.approvalHistory?.type?.name}
                    />
                  </Col>
                  {/* Chỉ trạng thái bị từ chối mới hiển thị lý do */}
                  {inventoryDetail?.approvalHistory?.type?.code == '12' && (
                    <Col xs={12}>
                      <RowDividerDisplay
                        labelId={`Lý do:`}
                        valueId={inventoryDetail?.approvalHistory?.reason}
                      />
                    </Col>
                  )}
                </Row>
              </Col>
            )}
          </Row>
        </Col>
      )}
    </Row>
  );
};

export default ContentTab1;

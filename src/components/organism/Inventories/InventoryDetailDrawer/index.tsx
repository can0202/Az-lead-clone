import { Col, Image, Row, Skeleton } from 'antd';
import React, { memo, useEffect, useState } from 'react';
import ReactPlayer from 'react-player';
import { useDispatch } from 'react-redux';

import AppTag from 'components/atoms/AppTag';
import { onGetInventoryDetailByCode } from 'redux/actions/Inventory';
import { PropertyType } from 'shared/constants/AppVariables';
import IntlMessages from '@crema/utility/IntlMessages';
import { isTikTokURL, isValidYoutubeURLVideo } from 'shared/constants/AppConst';
import AppText from 'components/atoms/AppText';
import RowDividerDisplay from 'components/molecules/RowDividerDisplay';
import DescriptionDisplay from 'components/molecules/DescriptionDisplay';
import AppLoader from '@crema/components/AppLoader';
import ImagePreview from 'components/molecules/ImageView';

import styles from './index.module.scss';

type PropsTypes = {
  recordCode: any;
};

const InventoryDetailDrawer = (props: PropsTypes) => {
  const { recordCode } = props;
  const dispatch = useDispatch();
  const [loading, setLoading] = useState<boolean>(false);
  const [inventoryDetail, setInventoryDetail] = useState<any>({});

  useEffect(() => {
    const fetchInventoryDetail = async () => {
      if (!recordCode) return;
      setLoading(true);
      const inventoryCode = recordCode;
      const res: any = await dispatch(
        onGetInventoryDetailByCode(inventoryCode, true),
      );
      setInventoryDetail(res);
      setLoading(false);
    };
    fetchInventoryDetail();
  }, [recordCode]);

  const videoUrl = inventoryDetail?.video;
  const isTiktok = isTikTokURL(videoUrl);
  const isValidUrl = ReactPlayer.canPlay(videoUrl);

  return loading ? (
    <AppLoader />
  ) : (
    <>
      <Row gutter={[0, 24]}>
        <Col xs={24}>
          <Row
            gutter={[12, 12]}
            align={'middle'}
            style={{ marginBottom: '10px' }}
          >
            <Col xs={24}>
              <AppText className="sm_title" style={{ fontSize: 16 }}>
                Thông tin chung
              </AppText>
            </Col>
            <Col xs={24} md={12}>
              <RowDividerDisplay
                labelId={'common.productCode'}
                valueId={inventoryDetail?.productCode}
              />
            </Col>
            <Col xs={24} md={12}>
              <RowDividerDisplay
                labelId={'common.realEstateName'}
                valueId={inventoryDetail?.name}
              />
            </Col>
            <Col xs={24} md={12}>
              <RowDividerDisplay
                labelId="common.status"
                valueId={inventoryDetail?.status?.name}
                color={inventoryDetail?.status?.color}
                isTag={true}
              />
            </Col>
            <Col xs={24} md={12}>
              <RowDividerDisplay
                labelId={'common.inventoryWarehouseName'}
                valueId={inventoryDetail?.inventoryWarehouse?.name}
              />
            </Col>
            <Col xs={24} md={12}>
              <RowDividerDisplay
                labelId={'common.unitPrice'}
                valueId={inventoryDetail?.price || inventoryDetail?.priceText}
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
                    ?.map((x) => x?.name || x?.value)
                    .join(', ');
                }
                return (
                  <Col xs={24} md={12} key={index}>
                    <RowDividerDisplay
                      labelId={configPropertyName}
                      valueId={configPropertyValue}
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
          <Row gutter={[0, 12]}>
            <Col xs={24}>
              <AppText className="sm_title">
                <IntlMessages id="common.image" />
              </AppText>
            </Col>
            {inventoryDetail?.fileAttachments ? (
              <Col xs={24}>
                <div
                  className={styles.info_attachments}
                  style={{ marginBottom: '8px' }}
                >
                  <Image.PreviewGroup preview={true}>
                    {inventoryDetail?.fileAttachments?.map(
                      (item: any, index: number) => {
                        return (
                          <ImagePreview
                            key={index}
                            src={item.url}
                            isAvatar={index === 0}
                          />
                        );
                      },
                    )}
                  </Image.PreviewGroup>
                </div>
              </Col>
            ) : (
              <Col xs={24}>
                <AppText type="secondary" ellipsis>
                  <IntlMessages id="common.notImage" />
                </AppText>
              </Col>
            )}
          </Row>
        </Col>
        <Col xs={24}>
          {/* Video */}
          <Row gutter={[0, 12]} style={{ marginBottom: '8px' }}>
            <Col>
              <AppText className="sm_title">
                <IntlMessages id="common.video" />
              </AppText>
            </Col>
          </Row>
          {inventoryDetail?.video ? (
            <div className={styles.info_video} style={{ marginBottom: '10px' }}>
              <Row gutter={[16, 0]} align={'middle'}>
                {isTiktok ? (
                  <Col xs={24}>
                    <a href={inventoryDetail?.video} target="_blank">
                      {inventoryDetail?.video}
                    </a>
                  </Col>
                ) : (
                  <Col xs={12} md={6}>
                    {isValidYoutubeURLVideo(inventoryDetail?.video) ? (
                      <>
                        {isValidUrl ? (
                          <ReactPlayer url={videoUrl} />
                        ) : (
                          <iframe
                            width="184"
                            height="124"
                            src={videoUrl}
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
            <Row gutter={[0, 12]} style={{ marginBottom: '8px' }}>
              <Col xs={24}>
                <AppText type="secondary" ellipsis>
                  <IntlMessages id="common.notVideo" />
                </AppText>
              </Col>
            </Row>
          )}
        </Col>
      </Row>
    </>
  );
};

export default memo(InventoryDetailDrawer);

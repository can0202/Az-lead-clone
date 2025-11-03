import { Col, Image, Row, Spin } from 'antd';
import React, { useEffect, useState } from 'react';
import ReactPlayer from 'react-player';
import { useDispatch } from 'react-redux';

import AppButton from 'components/atoms/AppButton';
import { onGetInventoryDetailByCode } from 'redux/actions/Inventory';
import AppTypo from 'components/atoms/AppTypo';
import IntlMessages from '@crema/utility/IntlMessages';
import { isValidYoutubeURLVideo } from 'shared/constants/AppConst';
import AppText from 'components/atoms/AppText';

import styles from '../style.module.scss';

type PropsTypes = {
  record: any;
  keyValue: string;
  loading: boolean;
  setLoading: any;
};

const ContentTab1 = (props: PropsTypes) => {
  const dispatch = useDispatch();
  const { record, keyValue, loading, setLoading } = props;
  const [transactionDetail, setTransactionDetail] = useState<any>({});

  useEffect(() => {
    if (keyValue === '1') {
      setLoading(true);
      const fetchInventoryDetail = async () => {
        const transactionCode = record?.inventory?.code;
        const res: any = await dispatch(
          onGetInventoryDetailByCode(transactionCode, true),
        );
        if (res) {
          setLoading(false);
          setTransactionDetail(res);
        }
      };
      fetchInventoryDetail();
    }
  }, [record, keyValue]);

  const videoUrl = transactionDetail?.video;
  const isValidUrl = ReactPlayer.canPlay(videoUrl);
  return (
    <>
      {loading ? (
        <div style={{ textAlign: 'center' }}>
          <Spin />
        </div>
      ) : (
        <>
          <Row gutter={[10, 8]} style={{ marginBottom: '10px' }}>
            <Col xs={24} md={12}>
              <Row gutter={[0, 0]} className={styles.col_item}>
                <Col className={styles.col_left}>
                  <AppTypo variant="p-md-reg">
                    <IntlMessages id="common.realEstateName" />
                  </AppTypo>
                </Col>
                <Col className={styles.col_right}>
                  <AppTypo variant="p-md-reg">
                    {transactionDetail?.name ? transactionDetail?.name : '-'}
                  </AppTypo>
                </Col>
              </Row>
            </Col>
            <Col xs={24} md={12}>
              <Row gutter={[0, 0]} className={styles.col_item}>
                <Col className={styles.col_left}>
                  <AppTypo variant="p-md-reg">
                    <IntlMessages id="common.nameProject" />
                  </AppTypo>
                </Col>
                <Col className={styles.col_right}>
                  <AppTypo variant="p-md-reg">
                    {transactionDetail?.project?.name
                      ? transactionDetail?.project?.name
                      : '-'}
                  </AppTypo>
                </Col>
              </Row>
            </Col>
            <Col xs={24} md={12}>
              <Row gutter={[0, 0]} className={styles.col_item}>
                <Col className={styles.col_left}>
                  <AppTypo variant="p-md-reg">
                    <IntlMessages id="common.inventoryWarehouseName" />
                  </AppTypo>
                </Col>
                <Col className={styles.col_right}>
                  <AppTypo variant="p-md-reg">
                    {transactionDetail?.inventoryWarehouse?.name
                      ? transactionDetail?.inventoryWarehouse?.name
                      : '-'}
                  </AppTypo>
                </Col>
              </Row>
            </Col>
            {transactionDetail?.inventoryDetails?.map(
              (item: any, index: number) => {
                const configPickList = item?.configProperty?.configPickList
                  ? true
                  : false;
                return (
                  <Col xs={24} md={12} key={index}>
                    <Row gutter={[0, 0]} className={styles.col_item}>
                      <Col className={styles.col_left}>
                        <AppTypo variant="p-md-reg">
                          {item?.configProperty?.name
                            ? item?.configProperty?.name
                            : '-'}
                        </AppTypo>
                      </Col>
                      <Col className={styles.col_right}>
                        <AppTypo variant="p-md-reg">
                          {configPickList
                            ? item?.value
                                ?.map((item: any) => item.name)
                                .join(', ')
                            : item?.value
                              ? item?.value
                              : '-'}
                        </AppTypo>
                      </Col>
                    </Row>
                  </Col>
                );
              },
            )}
          </Row>

          {/* Image */}
          {transactionDetail?.fileAttachments && (
            <>
              <Row gutter={[12, 12]} style={{ marginBottom: '10px' }}>
                <Col>
                  <AppTypo variant="p-lg-semi">Hình ảnh</AppTypo>
                </Col>
              </Row>
              <div
                className={styles.info_file_attachments}
                style={{ marginBottom: '10px' }}
              >
                <Image.PreviewGroup preview={true}>
                  {transactionDetail?.fileAttachments?.map(
                    (item: any, index: number) => {
                      return <Image key={index} src={item?.url} />;
                    },
                  )}
                </Image.PreviewGroup>
              </div>
            </>
          )}
          {/* Video */}
          {transactionDetail?.video && (
            <>
              <div
                className={styles.info_video}
                style={{ marginBottom: '10px' }}
              >
                <Row gutter={[16, 0]} align={'middle'}>
                  <Col xs={12} md={5}>
                    {isValidYoutubeURLVideo(transactionDetail?.video) ? (
                      <>
                        {isValidUrl ? (
                          <ReactPlayer url={transactionDetail?.video} />
                        ) : (
                          <iframe
                            width="184"
                            height="124"
                            src={transactionDetail?.video}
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
                  {/* <Col xs={12} md={19}>
                    <Row gutter={[0, 10]}>
                      <Col xs={24}>
                        <AppTypo variant='p-lg-semi'>Video</AppTypo>
                      </Col>
                      <Col xs={24}>
                        <a href={transactionDetail?.video} target='_blank'>
                          {transactionDetail?.video}
                        </a>
                      </Col>
                      <Col xs={24}>
                        <AppButton
                          href={transactionDetail?.video}
                          type='primary'
                          target='_blank'
                        >
                          Xem video
                        </AppButton>
                      </Col>
                    </Row>
                  </Col> */}
                </Row>
              </div>
            </>
          )}
          {/* Description */}
          <Row gutter={[12, 12]}>
            <Col xs={24}>
              <AppTypo variant="p-lg-semi">Mô tả</AppTypo>
            </Col>
            <Col xs={24}>
              {transactionDetail?.description?.replace(/<([^>]+)>/gi, '') ? (
                <div
                  dangerouslySetInnerHTML={{
                    __html: transactionDetail?.description,
                  }}
                />
              ) : (
                <AppText type="secondary">
                  <IntlMessages id="common.notDescription" />
                </AppText>
              )}
            </Col>
          </Row>
        </>
      )}
    </>
  );
};

export default ContentTab1;

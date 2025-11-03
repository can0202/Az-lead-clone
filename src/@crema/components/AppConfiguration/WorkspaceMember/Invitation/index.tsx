import React, { memo, useEffect, useState } from 'react';
import NotFound from '../NotFound';
import imgEmpty from 'assets/image/Layer_1.png';
import { Col, Row } from 'antd';
import CardItem from '../CardItem';
import CardDetail from '../CardDetail';
import AppLoader from '@crema/components/AppLoader';
import CardDetailInvite from '../CardDetailInvite';

type WorkspaceProps = {
  dataMember: any;
  handleSubmitInvite: (key: any) => void;
  handleCancelInvite: (key: any) => void;
  dataCooperatedDetail: any;
};

const Invitation = (props: WorkspaceProps) => {
  const {
    dataMember,
    handleSubmitInvite,
    handleCancelInvite,
    dataCooperatedDetail,
  } = props;
  const [isHasDetail, setIsHasDetail] = useState(false);
  const [itemDetail, setItemDetail] = useState(null);
  const [isLoading, setIsLoading] = useState(false);
  const [activeId, setActiveId] = useState<number | null>(null);

  const handleGetItem = (item: any) => {
    setActiveId(item?.id);
    setIsHasDetail(true);
    setIsLoading(true);
    setTimeout(() => {
      setItemDetail(item);
      setIsLoading(false);
    }, 500);
  };

  useEffect(() => {
    if (dataCooperatedDetail) {
      handleGetItem(dataCooperatedDetail?.shop);
      setActiveId(dataCooperatedDetail?.shop?.id);
    }
  }, [dataCooperatedDetail]);

  return (
    <div className="workspace config_modal_content">
      {dataMember?.shops?.length > 0 ? (
        <Row gutter={[8, 0]} style={{ height: '100%' }}>
          <Col xs={24} md={12}>
            <div className="list-item">
              {dataMember?.shops?.map((item: any, index: number) => {
                return (
                  <CardItem
                    key={index}
                    item={item}
                    handleGetItem={handleGetItem}
                    activeId={activeId}
                  />
                );
              })}
            </div>
          </Col>
          {isLoading ? (
            <Col xs={24} md={12}>
              <div className="loading">
                <AppLoader />
              </div>
            </Col>
          ) : (
            <Col xs={24} md={12}>
              <div className="detail detail-invite">
                <CardDetailInvite
                  itemDetail={itemDetail}
                  dataCooperatedDetail={dataCooperatedDetail}
                  isHasDetail={isHasDetail}
                  handleSubmitInvite={handleSubmitInvite}
                  handleCancelInvite={handleCancelInvite}
                />
              </div>
            </Col>
          )}
        </Row>
      ) : (
        <NotFound title="Chưa có dữ liệu lời mời" image={imgEmpty} />
      )}
    </div>
  );
};

export default memo(Invitation);

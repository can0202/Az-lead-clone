import React from 'react';
import { Col, List, Row, Skeleton } from 'antd';
import InfiniteScroll from 'react-infinite-scroll-component';

import AppButton from 'components/atoms/AppButton';
import AppLoader from '@crema/components/AppLoader';

import LogItem from './LogItem';
import styles from '../style.module.scss';
import useTab2 from './useTab2';
type PropsTypes = {
  activeValue: string;
  record: any;
};
const ContentTab2 = (props: PropsTypes) => {
  const { activeValue, record } = props;
  const { loading, total, logList, currentPage, handleLoadMoreData } = useTab2(
    activeValue,
    record,
  );

  const loadMoreButton = !loading ? (
    <div
      style={{
        textAlign: 'center',
        marginTop: 12,
        height: 32,
        lineHeight: '32px',
      }}
    >
      <AppButton type="default" onClick={handleLoadMoreData}>
        Xem thêm
      </AppButton>
    </div>
  ) : null;
  return (
    <>
      <Row>
        <Col xs={24}>
          <div id="scrollableDiv">
            <InfiniteScroll
              style={{ paddingBottom: '20px' }}
              className={styles.infiniteScroll}
              dataLength={logList?.length}
              next={handleLoadMoreData}
              hasMore={false}
              loader={
                loading && <Skeleton avatar paragraph={{ rows: 1 }} active />
              }
              scrollableTarget="scrollableDiv"
            >
              <List
                loading={{
                  spinning: loading,
                  indicator: <AppLoader />,
                }}
                dataSource={logList}
                renderItem={(item: any, index: number) => (
                  <LogItem item={item} index={index} />
                )}
                loadMore={
                  currentPage < total && !loading ? loadMoreButton : null
                }
              />
            </InfiniteScroll>
          </div>
        </Col>
      </Row>
    </>
  );
};

export default ContentTab2;

import { List, Skeleton } from 'antd';
import { memo } from 'react';
import InfiniteScroll from 'react-infinite-scroll-component';

import AppLoader from '@crema/components/AppLoader';
import AppButton from 'components/atoms/AppButton';

import CommentItem from './CommentItem';

type PropsTypes = {
  ref: any;
  loading: boolean;
  items: Array<any>;
  handleLoadMoreData: () => void;
  currentPage: number;
  totalPage: number;
  handleDeleteComment: (data: any) => void;
  handleUpdateComment: (data: any) => void;
};
const CommentList = (props: PropsTypes) => {
  const {
    ref,
    items,
    loading,
    handleLoadMoreData,
    currentPage,
    totalPage,
    handleDeleteComment,
    handleUpdateComment,
  } = props;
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
    <div id="scrollableDiv" ref={ref}>
      <InfiniteScroll
        // className={styles.infiniteScroll}
        dataLength={items?.length}
        next={handleLoadMoreData}
        hasMore={false}
        loader={loading && <Skeleton avatar paragraph={{ rows: 1 }} active />}
        scrollableTarget="scrollableDiv"
      >
        <List
          loading={{
            spinning: loading,
            indicator: <AppLoader />,
          }}
          dataSource={items}
          renderItem={(item: any, index: number) => (
            <CommentItem
              item={item}
              index={index}
              handleDeleteComment={handleDeleteComment}
              handleUpdateComment={handleUpdateComment}
            />
          )}
          locale={{
            emptyText: <p style={{ marginBottom: '0' }}>Chưa có thảo luận</p>,
          }}
          loadMore={currentPage < totalPage && !loading ? loadMoreButton : null}
        />
      </InfiniteScroll>
    </div>
  );
};

export default memo(CommentList);

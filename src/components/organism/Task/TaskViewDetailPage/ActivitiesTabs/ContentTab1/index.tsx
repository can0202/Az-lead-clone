import { Col, Row } from 'antd';
import React from 'react';

import AppButton from 'components/atoms/AppButton';
import AppEditorCollapsed from 'components/atoms/AppEditorCollapsed';
import IntlMessages from '@crema/utility/IntlMessages';
import AppModalV3 from 'components/molecules/AppModalV3';

import CommentUpdateModal from './CommentUpdateModal';
import useContentTab1 from './useContentTab1';
import CommentList from './CommentList';

type PropsTypes = {
  activeValue: string;
  record: any;
};

const ContentTab1 = (props: PropsTypes) => {
  const { activeValue, record } = props;
  const {
    mentions,
    mentionsLoading,
    ref,
    commentList,
    handleLoadMoreData,
    loading,
    submitLoading,
    modalProps,

    handleCreateComment,
    handleUpdateComment,
    handleDeleteComment,

    comment,
    setComment,

    updateItem,

    isOpenUpdateModal,
    setIsOpenUpdateModal,

    fetchTaskComments,

    currentPage,
    totalPage,
    isEditor,
    setIsEditor,
  } = useContentTab1(activeValue, record);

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
    <Row gutter={[10, 16]}>
      <CommentUpdateModal
        isOpen={isOpenUpdateModal}
        setIsOpen={setIsOpenUpdateModal}
        item={updateItem}
        mentions={mentions}
        fetchTaskComments={fetchTaskComments}
      />
      <AppModalV3 {...modalProps}>{modalProps?.children}</AppModalV3>
      <Col xs={24}>
        <CommentList
          ref={ref}
          items={commentList}
          loading={loading}
          handleLoadMoreData={handleLoadMoreData}
          currentPage={currentPage}
          totalPage={totalPage}
          handleDeleteComment={handleDeleteComment}
          handleUpdateComment={handleUpdateComment}
        />
      </Col>
      {/* <Col xs={24}>
        <div id='scrollableDiv' ref={ref}>
          <InfiniteScroll
            className={styles.infiniteScroll}
            dataLength={commentList?.length}
            next={handleLoadMoreData}
            hasMore={false}
            loader={
              loading && <Skeleton avatar paragraph={{ rows: 1 }} active />
            }
            scrollableTarget='scrollableDiv'
          >
            <List
              loading={{
                spinning: loading,
                indicator: <AppLoader />,
              }}
              dataSource={commentList}
              renderItem={(item: any, index: number) => (
                <CommentItem
                  item={item}
                  index={index}
                  handleDeleteComment={handleDeleteComment}
                  handleUpdateComment={handleUpdateComment}
                />
              )}
              locale={{ emptyText: <p>Chưa có thảo luận</p> }}
              loadMore={
                currentPage < totalPage && !loading ? loadMoreButton : null
              }
            />
          </InfiniteScroll>
        </div>
      </Col> */}
      <Col xs={24}>
        <Row gutter={[10, 10]}>
          <Col xs={24} hidden={mentionsLoading}>
            <AppEditorCollapsed
              mentions={mentions}
              data={comment}
              setData={setComment}
              isEditor={isEditor}
              setIsEditor={setIsEditor}
            />
          </Col>
          <Col xs={24} hidden={!isEditor}>
            <Row gutter={[10, 10]} justify={'end'}>
              <Col>
                <AppButton
                  type="default"
                  onClick={() => {
                    setIsEditor(false);
                    setComment('');
                  }}
                >
                  <IntlMessages id="common.cancel" />
                </AppButton>
              </Col>
              <Col>
                <AppButton
                  type="primary"
                  onClick={handleCreateComment}
                  disabled={!comment}
                  loading={submitLoading}
                >
                  <IntlMessages id="common.save" />
                </AppButton>
              </Col>
            </Row>
          </Col>
        </Row>
      </Col>
    </Row>
  );
};

export default ContentTab1;

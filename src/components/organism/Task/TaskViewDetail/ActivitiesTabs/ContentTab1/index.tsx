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
      {!mentionsLoading && (
        <Col xs={24}>
          <Row gutter={[10, 10]}>
            <Col xs={24}>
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
      )}
    </Row>
  );
};

export default ContentTab1;

import { useEffect, useRef, useState } from 'react';
import { useIntl } from 'react-intl';
import { useDispatch } from 'react-redux';
import { message } from 'antd';

import {
  onCreateTaskComment,
  onDeleteComment,
  onGetAllCommentsTaskLastest,
  onGetEmployeeMentionInProject,
  onGetTaskComments,
} from 'redux/actions/Task';
import { pageSize } from 'shared/constants/AppConst';
import { AppModalProps } from 'components/molecules/AppModalV3';
import { getUrlFromEditorHtml } from 'utils/StringHelper';

const useContentTab1 = (activeValue: string, record: any) => {
  const ref = useRef(null);
  const dispatch = useDispatch();
  const { messages } = useIntl();
  const [mentions, setMentions] = useState<any>([]);
  const [submitLoading, setSubmitLoading] = useState(false);
  const [commentList, setCommentList] = useState<any>([]);
  const [loading, setLoading] = useState(true);
  const [mentionsLoading, setMentionsLoading] = useState(true);
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPage, setTotalPage] = useState(0);
  const [isEditor, setIsEditor] = useState(false);

  const fetchTaskComments = async (loadmore?: boolean) => {
    setLoading(true);
    const taskCode = record?.code;
    const reqParams = {
      page: loadmore ? currentPage + 1 : 1,
      pageSize: pageSize.DEFAULT,
      isLoadMore: true,
      taskCode: taskCode,
      viewMode: true,
    };
    const res: any = await dispatch(onGetTaskComments(reqParams));
    const comments: Array<any> = res?.elements || [];
    const data = loadmore ? [...commentList, ...comments] : comments;

    const totalItems = res?.total || 0;
    const totalPages = Math.ceil(totalItems / pageSize.DEFAULT);

    setCurrentPage(res?.currentPage);
    setTotalPage(totalPages);
    setCommentList(data);
    setLoading(false);
  };

  const fetchEmployeesMentions = async () => {
    if (!record?.project?.code) {
      setMentionsLoading(false);
      return;
    }
    setMentionsLoading(true);
    const reqParams = {
      page: 1,
      pageSize: 100,
      projectCode: record?.project?.code,
      searchText: '',
      viewMode: true,
      isAlphabet: true,
    };
    const res: any = await dispatch(onGetEmployeeMentionInProject(reqParams));
    const elements: Array<any> = res?.elements || [];
    setMentions(elements);
    setMentionsLoading(false);
  };
  useEffect(() => {
    if (activeValue === '1') {
      fetchTaskComments();
      fetchEmployeesMentions();
    }
  }, [activeValue, record]);

  const handleCreateComment = async () => {
    if (!comment) {
      message.error('Vui lòng nhập thảo luận!');
      return;
    }
    setSubmitLoading(true);
    const attachments: Array<any> = getUrlFromEditorHtml(comment);
    const reqParams = {
      taskCode: record?.code,
      content: comment,
      attachments: attachments?.map((url: any) => ({ url: url })),
    };
    const res: any = await dispatch(onCreateTaskComment(reqParams));
    if (res) {
      setComment('');
      setIsEditor(false);
    }
    setSubmitLoading(false);
    const lastComment = commentList[0];
    if (lastComment) {
      const reqParams2 = {
        code: lastComment?.code,
        taskCode: record?.code,
        viewMode: true,
      };
      const res: any = await dispatch(onGetAllCommentsTaskLastest(reqParams2));
      if (res) {
        const comments: Array<any> = res || [];
        setCommentList([...comments, ...commentList]);

        fetchTaskComments();
      } else {
        fetchTaskComments();
      }
    } else {
      fetchTaskComments();
    }

    // Scroll to
    ref.current.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const handleLoadMoreData = async () => {
    await fetchTaskComments(true);
  };

  const [modalProps, setModalProps] = useState<AppModalProps>();

  const handleDeleteComment = async (commentCode: any) => {
    const modalProps: AppModalProps = {
      open: true,
      title: messages['common.submit'] as string,
      children: <p>Bạn có chắc chắn muốn xóa thảo luận này không?</p>,
      okText: messages['common.agree'] as string,
      cancelText: messages['common.cancel'] as string,
      onCancel: () => {
        setModalProps((pre) => ({ ...pre, open: false }));
      },
      onOk: async () => {
        await dispatch(onDeleteComment(commentCode));
        setModalProps((pre) => ({ ...pre, open: false }));
        fetchTaskComments();
      },
      onClosable: () => {
        setModalProps((pre) => ({ ...pre, open: false }));
      },
      disabled: false,
      width: 480,
    };
    setModalProps(modalProps);
  };

  const [updateItem, setUpdateItem] = useState<any>([]);
  const [isOpenUpdateModal, setIsOpenUpdateModal] = useState(false);

  const [comment, setComment] = useState<string>('');
  const commentRef = useRef(comment);
  useEffect(() => {
    commentRef.current = comment;
  }, [comment]);

  const handleUpdateComment = async (item: any) => {
    // const content = item?.content;
    // const modalProps: AppModalProps = {
    //   open: true,
    //   title: messages['common.deleteComment'] as string,
    //   children: (
    //     <CommentUpdate
    //       comment={content}
    //       mentions={mentions}
    //       setComment={setComment}
    //     />
    //   ),
    //   okText: messages['common.agree'] as string,
    //   cancelText: messages['common.cancel'] as string,
    //   onCancel: () => {
    //     setModalProps((pre) => ({ ...pre, open: false }));
    //   },
    //   onOk: async () => {
    //     const code = item?.code;
    //     const reqParams = {
    //       code: code,
    //       content: commentRef?.current,
    //       attachments: [],
    //     };
    //     const res: any = await dispatch(onUpdateTaskComment(reqParams));
    //     if (res) {
    //       setComment('');
    //       fetchTaskComments();
    //       setModalProps((pre) => ({ ...pre, open: false }));
    //     }
    //   },
    //   onClosable: () => {
    //     setModalProps((pre) => ({ ...pre, open: false }));
    //   },
    //   disabled: false,
    //   width: 480,
    // };
    // setModalProps(modalProps);
    setUpdateItem(item);
    setIsOpenUpdateModal(true);
  };
  return {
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
  };
};
export default useContentTab1;

import { useEffect, useState } from 'react';
import { useDispatch } from 'react-redux';

import IntlMessages from '@crema/utility/IntlMessages';
import AppModal from 'components/molecules/AppModal';
import { onUpdateTaskComment } from 'redux/actions/Task';
import { getUrlFromEditorHtml } from 'utils/StringHelper';

import CommentUpdate from '../CommentUpdate';
type PropsTypes = {
  item: any;
  mentions: Array<any>;
  isOpen: boolean;
  setIsOpen: (isOpen: boolean) => void;
  fetchTaskComments: () => void;
};

const CommentUpdateModal = (props: PropsTypes) => {
  const { item, mentions, isOpen, setIsOpen, fetchTaskComments } = props;
  const dispatch = useDispatch();
  useEffect(() => {
    if (!isOpen) return;
    const comment = item?.content;
    setComment(comment);
  }, [isOpen]);
  const [comment, setComment] = useState<any>('');
  const handleSubmit = async () => {
    const commentCode = item?.code;
    const attachments: Array<any> = getUrlFromEditorHtml(comment);
    const reqParams = {
      code: commentCode,
      content: comment,
      attachments: attachments?.map((url: any) => ({ url: url })) ?? [],
    };
    const res: any = await dispatch(onUpdateTaskComment(reqParams));
    if (res) {
      setComment('');
      setIsOpen(false);
      fetchTaskComments();
    }
  };
  const handleClose = () => {
    setComment('');
    setIsOpen(false);
  };

  return (
    <AppModal
      title={'Chỉnh sửa thảo luận'}
      openModal={isOpen}
      setOpenModal={setIsOpen}
      handleSubmit={handleSubmit}
      handleClose={handleClose}
      submitText={<IntlMessages id="common.save" />}
      closeText={<IntlMessages id="common.cancel" />}
      width={800}
      styles={{
        body: {
          height: 400,
        },
      }}
      disabled={!comment}
    >
      <CommentUpdate
        mentions={mentions}
        comment={comment}
        setComment={setComment}
      />
    </AppModal>
  );
};

export default CommentUpdateModal;

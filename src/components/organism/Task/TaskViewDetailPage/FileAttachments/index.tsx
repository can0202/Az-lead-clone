import { Dispatch, SetStateAction, useState } from 'react';
import { useIntl } from 'react-intl';
import { useDispatch } from 'react-redux';

import AppTypo from 'components/atoms/AppTypo';
import AppDraggerUploadVertical from 'components/molecules/AppDraggerUploadVertical';
import AppModal from 'components/molecules/AppModal';
import { onDeleteTaskFile, onUploadTaskFile } from 'redux/actions/Task';
import { createImageJson } from 'utils/FileHelper';

type PropsTypes = {
  editable?: boolean;
  taskCode: string;
  fileAttachments: Array<any>;
  setFileAttachments: Dispatch<SetStateAction<any>>;
};
const FileAttachments = (props: PropsTypes) => {
  const dispatch = useDispatch();
  const { messages } = useIntl();
  const {
    editable = true,
    taskCode,
    fileAttachments,
    setFileAttachments,
  } = props;
  const [isOpenModal, setIsOpenModal] = useState(false);
  const [modalInfo, setModalInfo] = useState<any>({
    title: '',
    description: '',
    submitText: '',
    closeText: '',
    handleClose: () => {},
    handleSubmit: () => {},
    onClosable: () => {
      setIsOpenModal(false);
    },
    disabled: true,
  });

  const handleCustomRequest = async (info: any) => {
    const { onSuccess, onError, file, onProgress } = info;
    const res: any = await dispatch(onUploadTaskFile(file, taskCode));
    if (res) {
      const { id, url, fileName, extention, type } = res;
      const newFile = createImageJson(id, url, fileName, extention, type);
      if (newFile) {
        setFileAttachments((prev: any) => [...prev, newFile]);
      }
      onSuccess('ok');
    } else {
      onError('error');
    }
  };

  const handleDeleteTaskFile = async (file: any) => {
    const modalInfo = {
      title: 'Xóa tệp',
      description: (
        <div>
          <AppTypo variant="p-md-reg">
            Bạn chắc chắn muốn xóa tệp
            <strong>{`${file?.name} `}</strong>không?
          </AppTypo>
        </div>
      ),
      submitText: messages['common.agree'],
      closeText: messages['common.cancel'],
      handleClose: () => {
        setIsOpenModal(false);
      },
      handleSubmit: async () => {
        const fileId = file?.uid;
        const res: any = await dispatch(onDeleteTaskFile(fileId));
        if (res)
          setFileAttachments(
            fileAttachments.filter((item: any) => item.uid !== file.uid),
          );
        setIsOpenModal(false);
      },
      disabled: false,
    };
    setModalInfo(modalInfo);
    setIsOpenModal(true);
  };
  return (
    <>
      <AppModal
        title={modalInfo?.title}
        description={modalInfo?.description}
        openModal={isOpenModal}
        setOpenModal={setIsOpenModal}
        handleSubmit={modalInfo?.handleSubmit}
        submitText={modalInfo?.submitText}
        handleClose={modalInfo?.handleClose}
        closeText={modalInfo?.closeText}
        disabled={modalInfo?.disabled}
        onClosable={modalInfo?.onClosable}
        destroyOnClose
        width={modalInfo?.width}
      />
      <AppDraggerUploadVertical
        fileList={fileAttachments}
        handleCustomRequest={handleCustomRequest}
        handleRemoveFile={handleDeleteTaskFile}
        disabled={!editable}
      />
    </>
  );
};
export default FileAttachments;

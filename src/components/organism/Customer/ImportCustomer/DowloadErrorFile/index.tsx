import { useEffect, useState } from 'react';
import { useIntl } from 'react-intl';
import { useDispatch } from 'react-redux';

import AppModalV3, { AppModalProps } from 'components/molecules/AppModalV3';
import { onDownloadFile } from 'redux/actions/Files';
type PropsTypes = {
  fileAttachmentMessage: any;
  open: boolean;
  setOpen: (open: boolean) => void;
};
const DowloadErrorFile = (props: PropsTypes) => {
  const { fileAttachmentMessage, open, setOpen } = props;
  const { messages } = useIntl();
  const dispatch = useDispatch();
  const handleDownloadFile = async (item: any) => {
    const fileId = item?.id;
    const res: any = await dispatch(onDownloadFile(fileId));
    if (res) {
      const fileName = item?.fileName;
      const url = window.URL.createObjectURL(new Blob([res.data]));
      const link = document.createElement('a');
      link.href = url;
      link.setAttribute('download', `${fileName}`);
      document.body.appendChild(link);
      link.click();
    }
  };
  const [modalProps, setModalProps] = useState<AppModalProps>({
    title: messages['common.uploadResult'] as string,
    okText: messages['common.close'] as string,
    onCancel: () => {
      setOpen(false);
    },
    onOk: () => {
      setOpen(false);
    },
    children: (
      <span>
        {fileAttachmentMessage?.message}. Tải danh sách khách hàng tải lên thất
        bại<a> Tại đây.</a>
      </span>
    ),
    onClosable: () => {
      setOpen(false);
    },
  });
  useEffect(() => {
    if (open) {
      setModalProps({
        title: messages['common.uploadResult'] as string,
        okText: messages['common.close'] as string,
        onCancel: () => {
          setOpen(false);
        },
        onOk: () => {
          setOpen(false);
        },
        children: (
          <span>
            {fileAttachmentMessage?.message}{' '}
            {fileAttachmentMessage?.fileAttachment && (
              <>
                Tải danh sách khách hàng tải lên thất bại
                <a
                  onClick={() =>
                    handleDownloadFile(fileAttachmentMessage?.fileAttachment)
                  }
                >
                  {' '}
                  Tại đây.
                </a>{' '}
              </>
            )}
          </span>
        ),
        onClosable: () => {
          setOpen(false);
        },
      });
    }
  }, [open]);
  return <AppModalV3 open={open} {...modalProps} />;
};
export default DowloadErrorFile;

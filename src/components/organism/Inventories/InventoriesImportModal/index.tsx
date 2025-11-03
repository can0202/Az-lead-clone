import { useCallback, useEffect, useState } from 'react';
import { useDispatch } from 'react-redux';

import { removeState } from 'utils/LocalStore';
import { onSubmitInventoriesFile } from 'redux/actions/Inventory';
import AppTitleLable from 'components/atoms/AppTitleLable';
import AppModalV3, { AppModalProps } from 'components/molecules/AppModalV3';
import IntlMessages from '@crema/utility/IntlMessages';
import AppText from 'components/atoms/AppText';
import { onDownloadFile } from 'redux/actions/Files';

import ImportInventoryContent from '../ImportInventoryContent';

type PropsTypes = {
  info: any;
  open: boolean;
  setOpen: (open: boolean) => void;
  setInfo: (info: any) => void;
  zIndex?: number;
};

const InventoriesImportModal = (props: PropsTypes) => {
  const { info, setInfo, open, setOpen } = props;
  const { action, record } = info;
  const [modalProps, setModalProps] = useState<AppModalProps>();
  const [current, setCurrent] = useState(0);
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

  const handleChangeModalProps = (value: AppModalProps): void => {
    setModalProps((prev) => ({ ...prev, ...value }));
  };

  const handleSubmit = useCallback(async (): Promise<void> => {
    if (current == 1) {
      setModalProps((prev) => ({ ...prev, confirmLoading: true }));
      const res: any = await dispatch(onSubmitInventoriesFile());
      setModalProps((prev) => ({
        ...prev,
        confirmLoading: false,
      }));

      if (res) {
        const fileAttachment = res?.fileAttachment;
        setTimeout(() => {
          setModalProps((prev) => ({
            ...prev,
            title: <IntlMessages id={'common.uploadResult'} />,
            children: (
              <div>
                <AppText>{`${res?.message}`}</AppText>
                {fileAttachment && (
                  <>
                    <AppText>{` Tải danh sách sản phẩm tải lên thất bại`}</AppText>
                    <a
                      onClick={() => handleDownloadFile(fileAttachment)}
                    >{` Tại đây`}</a>
                  </>
                )}
              </div>
            ),
            width: 400,
            styles: null,
            okText: <IntlMessages id={'common.close'} />,
            onOk: () => {
              setOpen(false);
            },
            cancelText: null,
            onCancel: () => {
              setOpen(false);
            },
          }));
          setOpen(true);
        }, 1000);
      }

      action();
      handleRemoveState();
      return;
    }
    setCurrent((prev) => prev + 1);
  }, [current]);

  const handleCancel = useCallback(() => {
    if (current == 0) {
      handleChangeModalProps({
        open: false,
      });
      handleRemoveState();
      return;
    }
    setCurrent((prev) => prev - 1);
  }, [current]);

  useEffect(() => {
    if (info) {
      const { record } = info;
      if (!record) return;
      const modalInfo: AppModalProps = {
        title: (
          <AppTitleLable
            title={'common.importInventory'}
            recordTitle={record?.code}
          />
        ),
        children: (
          <ImportInventoryContent
            info={info}
            current={current}
            handleChangeModalProps={handleChangeModalProps}
          />
        ),
        okText: current == 0 ? 'Tiếp tục' : 'Tải lên',
        cancelText: current == 0 ? 'Hủy' : 'Quay lại',
        onOk: handleSubmit,
        onCancel: handleCancel,
        onClosable: () => {
          handleRemoveState();
          setModalProps((prev) => ({ ...prev, open: false }));
        },
        width: 1200,
        confirmLoading: false,
        styles: {
          body: {
            height: 'auto',
            // height: current == 0 ? 'auto' : 'calc(100vh - 300px)',
            overflow: 'hidden',
          },
        },
      };
      setModalProps((prev) => ({ ...prev, ...modalInfo }));
    }
  }, [info, current, open]);

  const handleRemoveState = (): void => {
    const { draftString } = info;
    removeState([draftString]);
    setCurrent(0);
    setInfo({});
    setOpen(false);
  };

  return <AppModalV3 {...modalProps} open={open} />;
};

export default InventoriesImportModal;

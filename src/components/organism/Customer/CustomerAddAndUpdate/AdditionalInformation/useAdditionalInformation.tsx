import { AppState } from '@auth0/auth0-react';
import { Dispatch, SetStateAction, useEffect, useState } from 'react';
import { useIntl } from 'react-intl';
import { useDispatch, useSelector } from 'react-redux';
import { ModalProps } from 'antd';

import { onUploadFile } from 'redux/actions/UploadCommon';
import { AttachmentType } from 'shared/constants/AppVariables';
import { createImageJson } from 'utils/FileHelper';
import { AppModalProps } from 'components/molecules/AppModalV3';

const useAdditionalInformation = (
  fileList: Array<any>,
  setFileList: Dispatch<SetStateAction<any>>,
  handleSetFormData: (dataItems: Array<{ key: string; value: any }>) => void,
) => {
  const { messages } = useIntl();
  const { categories } = useSelector<AppState, AppState['category']>(
    ({ category }) => category,
  );
  const dispatch = useDispatch();
  const [modalProps, setModalProps] = useState<ModalProps>();

  const [customerGroupOptions, setCustomerGroupOptions] = useState([]);
  const [customerSourceOptions, setCustomerSourceOptions] = useState([]);
  useEffect(() => {
    if (categories) {
      const customerGroupOptions = categories?.customerGroupShopCat?.map(
        (item: any) => ({
          label: item?.name,
          value: item?.code,
        }),
      );
      const customerSourceOptions = categories?.customerSourceShopCat?.map(
        (item: any) => ({
          label: item?.name,
          value: item?.code,
        }),
      );
      setCustomerGroupOptions(customerGroupOptions);
      setCustomerSourceOptions(customerSourceOptions);
    }
  }, [categories]);

  const handleCustomRequest = async (options: any) => {
    const { onSuccess, onError, file } = options;
    const type = AttachmentType.FILE_CUSTOMER;
    const res: any = await dispatch(onUploadFile(file, type));
    if (res) {
      const { id, url, fileName, extention, type } = res;
      const newFile =
        createImageJson(id, url, fileName, extention, type) ?? null;
      setFileList((prev: any) => {
        const dataObject = [
          {
            key: 'fileAttachments',
            value: [...prev, newFile],
          },
        ];
        handleSetFormData(dataObject);
        return [...prev, newFile];
      });
      onSuccess('ok');
      return newFile;
    } else {
      onError('error');
    }
  };

  const handleRemoveFile = (file: any) => {
    const modalProps: AppModalProps = {
      title: 'Xóa tệp',
      children: (
        <span>
          Bạn chắc chắn muốn xóa tệp <strong>{`${file?.name} `}</strong>không?
        </span>
      ),
      okText: messages['common.agree'] as string,
      cancelText: messages['common.cancel'] as string,
      onCancel() {
        setModalProps((pre) => ({ ...pre, open: false }));
      },
      onOk: async () => {
        const newFileList = fileList.filter(
          (item: any) => item.uid !== file.uid,
        );
        const data = [
          {
            key: 'fileAttachments',
            value: newFileList,
          },
        ];
        handleSetFormData(data);
        setFileList(newFileList);
        setModalProps((pre) => ({ ...pre, open: false }));
      },
      onClosable() {
        setModalProps((pre) => ({ ...pre, open: false }));
      },
      disabled: false,
    };
    setModalProps(modalProps);
    setModalProps((pre) => ({ ...pre, open: true }));
  };

  return {
    modalProps,
    customerGroupOptions,
    customerSourceOptions,
    handleCustomRequest,
    handleRemoveFile,
  };
};
export default useAdditionalInformation;

import { useDispatch } from 'react-redux';
import { useEffect, useState } from 'react';

import { loadState } from 'utils/LocalStore';
import { onUploadInventoriesFile } from 'redux/actions/Inventory';
import { AppModalProps } from 'components/molecules/AppModalV3';
import { onDownloadFormAttachment } from 'redux/actions/Files';

const useStep1 = (
  info: any,
  handleChangeModalProps: (value: AppModalProps) => void,
) => {
  const dispatch = useDispatch();
  const [loading, setLoading] = useState(false);
  const [fileList, setFileList] = useState([]);
  const [disableDragger, setDisableDragger] = useState(false);
  const { record } = info;
  useEffect(() => {
    handleChangeModalProps({ disabled: !(fileList.length > 0) });
  }, [fileList]);

  const handleExportExcel = async (): Promise<void> => {
    setLoading(true);
    const { draftString } = info;
    const dataSource = loadState(draftString);
    const formCode = record?.form?.fileAttachment?.id;
    const res: any = await onDownloadFormAttachment(formCode);
    if (res) {
      const url = window.URL.createObjectURL(new Blob([res.data]));
      const link = document.createElement('a');
      link.href = url;
      link.setAttribute('download', `${dataSource?.name.toString()}.xlsx`);
      document.body.appendChild(link);
      link.click();
    }
    setLoading(false);
  };

  const handleCustomRequest = async (options: any) => {
    setLoading(true);
    const { onSuccess, onError, file, onProgress } = options;
    const { code: warehouseCode } = loadState(info.draftString) || {};
    const res: any = await dispatch(
      onUploadInventoriesFile(file, warehouseCode),
    );
    const isSuccess = res?.code === 200;
    if (isSuccess) {
      const newFileList: any = [file];
      setFileList(newFileList);
      onSuccess('ok');
    } else {
      onError('error');
    }
    setDisableDragger(isSuccess);
    setLoading(false);
  };

  const handleRemoveFile = (file: any) => {
    setFileList((prevFileList) =>
      prevFileList.filter((item: any) => item.uid !== file.uid),
    );
    setDisableDragger(false);
    handleChangeModalProps({
      disabled: true,
    });
  };

  const handleChangeFile = (info: any) => {
    setFileList(info.fileList);
  };

  return {
    loading,
    handleRemoveFile,
    handleExportExcel,
    handleCustomRequest,
    handleChangeFile,
    fileList,
    disableDragger,
  };
};

export default useStep1;

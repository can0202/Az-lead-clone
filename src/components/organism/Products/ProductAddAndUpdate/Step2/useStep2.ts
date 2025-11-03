import { FormInstance } from 'antd';
import { useCallback, useEffect, useState } from 'react';

import { loadState } from 'utils/LocalStore';
import { checkValidateForm } from 'utils/FormUtils';
import { ActionType, AttachmentType } from 'shared/constants/AppVariables';
import { AppModalProps } from 'components/molecules/AppModalV3';

const useStep2 = (
  info: any,
  form: FormInstance,
  current: number,
  handleSetFormData: (dataItems: Array<{ key: string; value: any }>) => void,
  handleChangeModalProps: (value: AppModalProps) => void,
) => {
  const selectFields: any = [];
  const optionalFields = ['video'];
  const [inventoryImages, setInventoryImages] = useState<Array<any>>([]);

  const handleChangeFormData = (e: any) => {
    const fieldInfo = e[0];
    const { name, value } = fieldInfo;
    const data = [
      {
        key: name[0],
        value: selectFields.includes(name[0])
          ? {
              key: name[0],
              value: value,
            }
          : value,
      },
    ];
    handleSetFormData(data);
    handleCheckFormData();
  };

  const handleCheckFormData = () => {
    const isValid: boolean = checkValidateForm(form, optionalFields);
    handleChangeModalProps({
      disabled: !isValid,
    });
  };

  const splitArray = (array) => {
    if (!array || array.length === 0)
      return { firstArray: [], secondArray: [] };
    const [firstValue, ...restValues] = array;
    return { firstArray: [firstValue], secondArray: restValues };
  };

  const handleAfterChange = useCallback(
    (files: Array<any>) => {
      const { firstArray, secondArray } = splitArray(files);
      const data = [
        {
          key: 'thumbnailImages',
          value: firstArray,
        },
        {
          key: 'inventoryImages',
          value: secondArray,
        },
      ];
      handleSetFormData(data);
    },
    [handleSetFormData],
  );

  useEffect(() => {
    const { type } = info;
    const draftString =
      type === ActionType.ADD ? 'add-product' : 'update-product';
    const dataSource: any = loadState(draftString);
    if (dataSource && Object.keys(dataSource).length > 0) {
      form.setFieldsValue({
        video: dataSource?.video,
      });
      const thumbnailImages: Array<Array<any>> =
        dataSource?.thumbnailImages || [];
      const inventoryImages = dataSource?.inventoryImages || [];
      const images = [...thumbnailImages, ...inventoryImages];
      setInventoryImages(images);
    }
  }, [current]);

  return {
    inventoryImages,
    setInventoryImages,
    handleChangeFormData,
    handleAfterChange,
  };
};

export default useStep2;

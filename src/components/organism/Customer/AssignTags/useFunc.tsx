import { debounce } from 'lodash';
import { FormInstance } from 'antd/lib';
import { useCallback, useEffect, useState } from 'react';

import { pageSize } from 'shared/constants/AppConst';
import { checkValidateForm } from 'utils/FormUtils';
import { getOptionsByValues } from 'utils/ObjectHelper';
import { AppModalProps } from 'components/molecules/AppModalV3';

const useAssignTags = (
  form: FormInstance,
  handleChangeModalProps: (data: AppModalProps) => void,
  currentTags?: Array<any>,
) => {
  const [initTagsOptions, setInitTagsOptions] = useState<any>([]);
  const [tagsSearchParams, setTagsSearchParams] = useState<any>({
    page: 1,
    pageSize: pageSize.LOAD_MORE,
    isLoadMore: true,
    isAlphabet: true,
    viewMode: true,
  });

  useEffect(() => {
    if (currentTags && currentTags.length > 0) {
      const tagOptions: Array<any> = getOptionsByValues(currentTags);
      form.setFieldsValue({
        tags: currentTags.map((item: any) => item.code),
      });
      setInitTagsOptions(tagOptions);
    }
  }, [currentTags]);

  const handleFieldsChangeDebound = () => {
    const optionalFields = [];
    const isValid = checkValidateForm(form, optionalFields);
    handleChangeModalProps({ disabled: !isValid });
  };

  const handleFieldsChange = useCallback(
    debounce((e) => handleFieldsChangeDebound(), 200),
    [],
  );
  return {
    form,
    initTagsOptions,
    tagsSearchParams,
    setTagsSearchParams,
    handleFieldsChange,
  };
};
export default useAssignTags;

import { debounce } from 'lodash';
import { FormInstance } from 'antd';
import { useCallback } from 'react';

import { checkValidateForm } from 'utils/FormUtils';
import { AppModalProps } from 'components/molecules/AppModalV3';
import { pageSize } from 'shared/constants/AppConst';

const useJobTitleAddAndUpdate = (
  form: FormInstance,
  handleChangeModalProps: (props: AppModalProps) => void,
) => {
  const searchParams = {
    page: 1,
    pageSize: pageSize.LOAD_MORE,
    isLoadMore: true,
    isAlphabet: true,
  };
  const handleFieldsChangeDebound = () => {
    const optionalFields = ['description'];
    const isValid = checkValidateForm(form, optionalFields);
    handleChangeModalProps({ disabled: !isValid });
  };
  const handleFieldsChange = useCallback(
    debounce((e) => handleFieldsChangeDebound(), 100),
    [],
  );
  return { searchParams, handleFieldsChange };
};

export default useJobTitleAddAndUpdate;

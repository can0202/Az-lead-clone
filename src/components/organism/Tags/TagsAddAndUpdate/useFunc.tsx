import { debounce } from 'lodash';
import { FormInstance } from 'antd';
import { useCallback } from 'react';

import { checkValidateForm } from 'utils/FormUtils';
import { AppModalProps } from 'components/molecules/AppModalV3';

const useTagsAddAndUpdate = (
  form: FormInstance,
  handleChangeModalProps: (props: AppModalProps) => void,
) => {
  const handleFieldsChangeDebound = () => {
    const optionalFields = ['description'];
    const isValid = checkValidateForm(form, optionalFields);
    handleChangeModalProps({ disabled: !isValid });
  };
  const handleFieldsChange = useCallback(
    debounce((e) => handleFieldsChangeDebound(), 100),
    [],
  );
  return { handleFieldsChange };
};

export default useTagsAddAndUpdate;

import { Form, message } from 'antd';
import { useCallback, useState } from 'react';
import { useDispatch } from 'react-redux';
import { debounce } from 'lodash';

import { onUpdateEmployee } from 'redux/actions/Employees';
import { checkValidateForm } from 'utils/FormUtils';
import { onGetCurrentUser } from 'redux/actions/Auth';
import { AppModalProps } from 'components/molecules/AppModalV3';

const useEmployeeInfoEdit = (
  info: any,
  isOpen: boolean,
  setIsOpen: (isOpen: boolean) => void,
) => {
  const dispatch = useDispatch();
  const [form] = Form.useForm();
  const [modalProps, setModalProps] = useState<AppModalProps>();
  const [disabled, setDisabled] = useState(false);
  const [fileAttachments, setFileAttachments] = useState<Array<any>>([]);

  const handleSubmit = async () => {
    handleChaneModalProps({
      confirmLoading: true,
    });
    const code = info?.record?.code;
    const workSpaces: Array<any> = [];
    let check = true;
    const workSpacesDatasource =
      form.getFieldsValue().workSpacesDatasource || [];
    workSpacesDatasource?.map((item: any) => {
      if (!item?.department && !item?.position) {
        check = false;
      }
      if (item?.department && item?.position) {
        workSpaces.push({
          department: item?.department
            ? {
                code: item?.department?.value,
              }
            : null,
          position: item?.position
            ? {
                code: item?.position?.value,
              }
            : null,
        });
      }
    });
    if (!check) {
      message.error('Vui lòng điền đầy đủ thông tin phòng ban và chức vụ!');
      handleChaneModalProps({
        confirmLoading: false,
      });
      return;
    }
    const avatar = form.getFieldsValue().avatar || [];
    const validFiles =
      fileAttachments?.filter((item: any) => item?.status === 'done') || [];
    const allFiles = [...avatar, ...validFiles];

    const payload = {
      ...form.getFieldsValue(),
      code: code,
      workSpaces: workSpaces,
      fileAttachments: allFiles?.map((item: any) => {
        return {
          id: item?.uid,
        };
      }),
    };
    const res: any = await dispatch(onUpdateEmployee(payload));
    handleChaneModalProps({
      confirmLoading: false,
    });

    if (res) {
      setIsOpen(false);
      info.action();
      await dispatch(onGetCurrentUser()); // Sau này cần kiểm tra xem có phải chính nó không rồi mới gọi
    }
  };

  const handleFieldsChange = debounce(() => {
    const optionalFields = [
      'name',
      'email',
      'gender',
      'birthday',
      'labourContract',
      'province',
      'district',
      'wards',
      'street',
      'avatar',
      'phone',
    ];
    const isValid = checkValidateForm(form, optionalFields);
    setDisabled(!isValid);
  }, 200);

  const handleChaneModalProps = useCallback((values: AppModalProps) => {
    setModalProps((prev) => ({ ...prev, ...values }));
  }, []);

  return {
    modalProps,
    form,
    disabled,
    handleSubmit,
    handleFieldsChange,
    fileAttachments,
    setFileAttachments,
  };
};

export default useEmployeeInfoEdit;

import { Form } from 'antd';
import { useEffect, useState } from 'react';
import { useIntl } from 'react-intl';
import { useDispatch } from 'react-redux';

import { AppModalProps } from 'components/molecules/AppModalV3';
import AppTitleLable from 'components/atoms/AppTitleLable';
import { onCreateRole, onUpdateRole } from 'redux/actions/Roles';
import { ActionType } from 'shared/constants/AppVariables';
import { checkValidateForm } from 'utils/FormUtils';

const usePropertyModal = (info: any, setIsOpen: (isOpen: boolean) => void) => {
  const dispatch = useDispatch();
  const { record } = info;
  const { messages } = useIntl();
  const [form] = Form.useForm();
  const [modalProps, setModalProps] = useState<AppModalProps>();

  const handleSetModalData = (type: string) => {
    const { action } = info;
    switch (type) {
      case ActionType.ADD:
        setModalProps({
          title: messages['common.addRole'] as string,
          okText: messages['common.save'] as string,
          cancelText: messages['common.cancel'] as string,
          onOk: async () => {
            setModalProps((pre) => ({ ...pre, confirmLoading: true }));
            const { name, description } = form.getFieldsValue();
            const payload = {
              name,
              description,
            };
            const res: any = await dispatch(onCreateRole(payload));
            if (res) {
              action();
              handleRemoveState();
              setIsOpen(false);
            }
            setModalProps((pre) => ({ ...pre, confirmLoading: false }));
          },
          onCancel: () => {
            setIsOpen(false);
          },
          onClosable: () => {
            setIsOpen(false);
          },
          disabled: true,
        });
        break;
      case ActionType.EDIT:
        setModalProps({
          title: (
            <AppTitleLable
              title={'common.editRole'}
              recordTitle={record?.code}
            />
          ),
          okText: messages['common.save'] as string,
          cancelText: messages['common.cancel'] as string,
          onOk: async () => {
            setModalProps((pre) => ({ ...pre, confirmLoading: true }));
            const { name, description } = form.getFieldsValue();
            const code = record.code;
            const payload = {
              code,
              name,
              description,
            };
            const res: any = await dispatch(onUpdateRole(payload));
            if (res) {
              action();
              handleRemoveState();
              setIsOpen(false);
            }
            setModalProps((pre) => ({ ...pre, confirmLoading: false }));
          },
          onCancel: () => {
            setIsOpen(false);
          },
          onClosable: () => {
            setIsOpen(false);
          },
          disabled: false,
        });
        break;
      case ActionType.VIEW:
        setModalProps({
          title: (
            <AppTitleLable
              title={'common.viewDetailRole'}
              recordTitle={record?.code}
            />
          ),
          okText: messages['common.close'] as string,
          cancelText: '',
          onOk: () => {
            setIsOpen(false);
          },
          onClosable: () => {
            setIsOpen(false);
          },
          disabled: false,
        });
        break;
    }
  };

  const handleSetValueForm = (record: any) => {
    form.setFieldsValue({
      name: record?.name,
      description: record?.description,
    });
  };

  useEffect(() => {
    if (info) {
      const { type, record } = info;
      handleSetModalData(type);
      handleSetValueForm(record);
    }
  }, [info]);

  const handleRemoveState = (): void => {
    form.resetFields();
  };

  const optionalFields = ['description'];
  const handleFieldsChange = () => {
    const isValid = checkValidateForm(form, optionalFields);
    setModalProps((prev) => ({ ...prev, disabled: !isValid }));
  };

  return {
    form,
    modalProps,
    handleFieldsChange,
  };
};

export default usePropertyModal;

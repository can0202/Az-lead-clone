import { Form, message } from 'antd';
import { useEffect, useState } from 'react';
import { useIntl } from 'react-intl';
import { useDispatch } from 'react-redux';

import { AppModalProps } from 'components/molecules/AppModalV3';
import AppTitleLable from 'components/atoms/AppTitleLable';
import { onGetCurrentUser } from 'redux/actions/Auth';
import {
  onCreateDepartment,
  onUpdateDepartment,
} from 'redux/actions/Departments';
import { ActionType } from 'shared/constants/AppVariables';
import { removeState } from 'utils/LocalStore';

const useFunc = (
  info: any,
  isOpen: boolean,
  setIsOpen: (disabled: boolean) => void,
) => {
  const { type, draftString, action } = info;
  const { messages } = useIntl();
  const [form] = Form.useForm();
  const dispatch = useDispatch();
  const [modalProps, setModalProps] = useState<AppModalProps>();

  const handleSetModalData = (type: string, record?: any) => {
    switch (type) {
      case ActionType.VIEW: {
        setModalProps({
          title: (
            <AppTitleLable
              title={messages['common.viewDepartment'] as string}
              recordTitle={record?.code}
            />
          ),
          okText: messages['common.close'] as string,
          cancelText: '',
          disabled: false,
          onCancel: () => {
            handleRemoveState();
            setIsOpen(false);
          },
          onClosable: () => {
            handleRemoveState();
            setIsOpen(false);
          },
        });
        break;
      }
      case ActionType.EDIT: {
        setModalProps({
          title: (
            <AppTitleLable
              title={messages['common.editDepartment'] as string}
              recordTitle={record?.code}
            />
          ),
          onCancel: () => {
            handleRemoveState();
            setIsOpen(false);
          },
          onClosable: () => {
            handleRemoveState();
            setIsOpen(false);
          },
          okText: messages['common.save'] as string,
          cancelText: messages['common.cancel'] as string,
          disabled: false,
        });
        break;
      }
      case ActionType.ADD: {
        setModalProps({
          title: messages['common.addDepartment'] as string,
          onCancel: () => {
            handleRemoveState();
            setIsOpen(false);
          },
          onClosable: () => {
            handleRemoveState();
            setIsOpen(false);
          },
          okText: messages['common.save'] as string,
          cancelText: messages['common.cancel'] as string,
          disabled: true,
        });
        break;
      }
    }
  };

  useEffect(() => {
    if (isOpen) {
      const { type, record } = info;
      handleSetModalData(type, record);
    }
  }, [info, isOpen]);

  const handleSubmit = async () => {
    switch (type) {
      case ActionType.VIEW: {
        handleRemoveState();
        action();
        break;
      }
      case ActionType.ADD: {
        handleChangeModalProps({ confirmLoading: true });
        const { name, description, employee, position } = form.getFieldsValue();
        const payload = {
          name,
          description,
          employee,
          position,
        };
        if (employee && !position) {
          handleChangeModalProps({ confirmLoading: false });
          message.error('Vui lòng chọn chức danh cho nhân viên quản lý');
          return;
        }
        const res: any = await dispatch(onCreateDepartment(payload));
        if (res) {
          handleRemoveState();
          action();
          dispatch(onGetCurrentUser()); // Sau này cần kiểm tra xem có update chính nó không mới gọi
        }
        handleChangeModalProps({ confirmLoading: false });
        break;
      }
      case ActionType.EDIT: {
        handleChangeModalProps({ confirmLoading: true });
        const { record } = info;
        const { name, description, employee, position } = form.getFieldsValue();
        const code = record?.code;
        const payload = {
          code,
          name,
          description,
          employee,
          position,
        };
        if (employee && !position) {
          handleChangeModalProps({ confirmLoading: false });
          message.error('Vui lòng chọn chức danh cho nhân viên quản lý');
          return;
        }
        const res: any = await dispatch(onUpdateDepartment(payload));
        if (res) {
          handleRemoveState();
          action();
          dispatch(onGetCurrentUser()); // Sau này cần kiểm tra xem có update chính nó không mới gọi
        }
        handleChangeModalProps({ confirmLoading: false });
        break;
      }
      default: {
        break;
      }
    }
  };
  const handleRemoveState = () => {
    removeState([draftString]);
  };

  const handleChangeModalProps = (values: AppModalProps) => {
    setModalProps((prev) => ({ ...prev, ...values }));
  };

  return {
    form,
    handleSubmit,
    modalProps,
    handleRemoveState,
    handleChangeModalProps,
  };
};

export default useFunc;

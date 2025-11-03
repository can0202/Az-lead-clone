import { Form } from 'antd';
import { useEffect, useState } from 'react';
import { useIntl } from 'react-intl';
import { useDispatch } from 'react-redux';

import { onCreateProperty, onUpdateProperty } from 'redux/actions/Property';
import { ActionType } from 'shared/constants/AppVariables';
import AppTitleLable from 'components/atoms/AppTitleLable';
import { AppModalProps } from 'components/molecules/AppModalV3';

const usePropertyModal = (info: any, setIsOpen: (isOpen: boolean) => void) => {
  const dispatch = useDispatch();
  const { record } = info;
  const { messages } = useIntl();
  const [form] = Form.useForm();
  const [popForm] = Form.useForm();
  const [modalProps, setModalProps] = useState<AppModalProps>();
  const handleSetModalProps = (type: string) => {
    switch (type) {
      case ActionType.ADD: {
        setModalProps({
          title: messages['common.addProperty'] as string,
          okText: messages['common.save'] as string,
          cancelText: messages['common.cancel'] as string,
          disabled: true,
        });
        break;
      }
      case ActionType.EDIT: {
        setModalProps({
          title: (
            <AppTitleLable
              title={'common.editProperty'}
              recordTitle={record?.code}
            />
          ),
          okText: messages['common.save'] as string,
          cancelText: messages['common.cancel'] as string,
          disabled: false,
        });
        break;
      }
      case ActionType.VIEW: {
        setModalProps({
          title: (
            <AppTitleLable
              title={'common.viewDetailProperty'}
              recordTitle={record?.code}
            />
          ),
          okText: messages['common.close'] as string,
          cancelText: '',
          disabled: false,
        });
        break;
      }
    }
  };

  useEffect(() => {
    if (info) {
      const { type } = info;
      handleSetModalProps(type);
    }
  }, [info]);

  const handleSubmit = async (): Promise<void> => {
    setModalProps((pre) => ({ ...pre, confirmLoading: true }));
    const { type, record } = info;
    const { name, configDataType, description } = form.getFieldsValue();
    const { action } = info;
    const {
      isRequired,
      minValue,
      maxValue,
      minLength,
      maxLength,
      isInteger,
      configPickList,
      isMultiChoice,
      isNotDuplicate,
    } = popForm.getFieldsValue();

    const params = {
      code: record?.code,
      name,
      configDataType: configDataType
        ? {
            code: configDataType,
          }
        : null,
      description,
      isRequired: isRequired ? true : false,
      minValue,
      maxValue,
      minLength,
      maxLength,
      isInteger: isInteger ? true : false,
      configPickList: configPickList
        ? {
            code: configPickList,
          }
        : null,
      isMultiChoice: isMultiChoice ? true : false,
      isNotDuplicate: isNotDuplicate ? true : false,
    };
    switch (type) {
      case ActionType.ADD: {
        const res: any = await dispatch(onCreateProperty(params));
        if (res) {
          action();
        }
        break;
      }
      case ActionType.EDIT: {
        const res: any = await dispatch(onUpdateProperty(params));
        if (res) {
          action();
        }
        break;
      }
      case ActionType.VIEW: {
        action();
        break;
      }
    }
    setModalProps((pre) => ({ ...pre, confirmLoading: false }));
  };
  const handleClose = (): void => {
    setIsOpen(false);
  };

  const handleChangeModalProps = (props: AppModalProps) => {
    setModalProps((pre) => ({ ...pre, ...props }));
  };
  return {
    form,
    popForm,
    modalProps,
    handleSubmit,
    handleClose,
    handleChangeModalProps,
  };
};

export default usePropertyModal;

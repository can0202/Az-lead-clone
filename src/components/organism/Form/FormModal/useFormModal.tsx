import { Form } from 'antd';
import { useEffect, useState } from 'react';
import { useIntl } from 'react-intl';
import { useDispatch } from 'react-redux';
import { debounce } from 'lodash';

import { onCreateForm, onUpdateForm } from 'redux/actions/Form';
import { ActionType } from 'shared/constants/AppVariables';
import { checkValidateForm } from 'utils/FormUtils';
import AppTitleLable from 'components/atoms/AppTitleLable';
import { AppModalProps } from 'components/molecules/AppModalV3';

const useFormModal = (info: any, setIsOpen: (isOpen: boolean) => void) => {
  const [form] = Form.useForm();
  const dispatch = useDispatch();
  const { messages } = useIntl();
  const [modalProps, setModalProps] = useState<AppModalProps>({});
  const [propertySelectedRows, setPropertySelectedRows] = useState<Array<any>>(
    [],
  );
  const isInUse =
    info?.record?.usedStatus?.code === '2' && info?.type === ActionType.EDIT;

  const handleSetModalData = () => {
    const { type, record } = info;
    switch (type) {
      case ActionType.ADD: {
        handleChangeModalProps({
          title: messages['common.addForm'] as string,
          okText: messages['common.save'] as string,
          cancelText: messages['common.cancel'] as string,
          disabled: true,
        });
        break;
      }
      case ActionType.EDIT: {
        handleChangeModalProps({
          title: (
            <AppTitleLable
              title={'common.editForm'}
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
        handleChangeModalProps({
          title: (
            <AppTitleLable
              title={'common.viewDetailForm'}
              recordTitle={record?.code}
            />
          ),
          okText: messages['common.close'] as string,
          cancelText: '',
          disabled: false,
        });
        break;
      }
      default:
    }
  };

  useEffect(() => {
    handleSetModalData();
  }, [info]);

  const handleSubmit = async (): Promise<void> => {
    handleChangeModalProps({ confirmLoading: true });
    const { action, type, record } = info;
    const code = record?.code;
    const { name, description } = form.getFieldsValue();
    const configProperties: any = [];
    propertySelectedRows
      ?.filter((item: any) => item?.isInvisible === false)
      ?.map((item: any) => {
        configProperties.push({
          code: item.code,
          isEnabledDynamicSearch: item?.isEnabledDynamicSearch,
        });
      });
    const payload = {
      code,
      name,
      description,
      configProperties,
    };

    switch (type) {
      case ActionType.ADD: {
        const res: any = await dispatch(onCreateForm(payload));
        if (res) {
          action();
          handleClose();
        }
        break;
      }
      case ActionType.EDIT: {
        const res: any = await dispatch(onUpdateForm(payload));
        if (res) {
          action();
          handleClose();
        }
        break;
      }
      case ActionType.VIEW: {
        action();
        handleClose();
        break;
      }
    }
    handleChangeModalProps({ confirmLoading: false });
  };
  const handleClose = (): void => {
    setIsOpen(false);
    setTimeout(() => {
      form.resetFields();
    }, 200);
  };

  const handleCheckFormData = debounce(() => {
    const optionalFields = ['description'];
    const isValid = checkValidateForm(form, optionalFields);
    handleChangeModalProps({ disabled: !isValid });
  }, 200);

  const handleChangeModalProps = (props: AppModalProps) => {
    setModalProps((pre) => ({ ...pre, ...props }));
  };

  return {
    form,
    modalProps,
    handleSubmit,
    handleClose,
    handleCheckFormData,
    propertySelectedRows,
    setPropertySelectedRows,
    isInUse,
  };
};

export default useFormModal;

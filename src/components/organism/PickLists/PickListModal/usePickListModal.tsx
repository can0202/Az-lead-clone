import { Form, message, Popconfirm } from 'antd';
import { debounce } from 'lodash';
import { useCallback, useEffect, useState } from 'react';
import { useIntl } from 'react-intl';
import { useDispatch } from 'react-redux';

import { AppModalProps } from 'components/molecules/AppModalV3';
import AppTitleLable from 'components/atoms/AppTitleLable';
import {
  onCreatePickList,
  onGetPickListByCode,
  onUpdatePickList,
} from 'redux/actions/PickList';
import { ActionType } from 'shared/constants/AppVariables';
import { checkValidateForm } from 'utils/FormUtils';

const usePickListModal = (info: any, setIsOpen: (isOpen: boolean) => void) => {
  const dispatch = useDispatch();
  const [form] = Form.useForm();
  const { type, record, action } = info;
  const { messages } = useIntl();
  const inintOptions = [
    {
      id: 0,
      name: '',
    },
    {
      id: 1,
      name: '',
    },
  ];

  const [disabled, setDisabled] = useState<boolean>(false);
  const [modalProps, setModalProps] = useState<AppModalProps>();
  const [dataSource, setDataSource] = useState<Array<any>>(inintOptions);

  const handleSetAppModalConfig = useCallback(() => {
    if (!type) return;

    const modalConfigMap = {
      [ActionType.VIEW]: {
        title: (
          <AppTitleLable
            title={'common.listInformation'}
            recordTitle={record?.code}
          />
        ),
        okText: messages['common.close'] as string,
        cancelText: '',
        disabled: false,
      },
      [ActionType.ADD]: {
        title: messages['common.addPickList'] as string,
        okText: messages['common.save'] as string,
        cancelText: messages['common.cancel'] as string,
        disabled: true,
      },
      [ActionType.EDIT]: {
        title: (
          <AppTitleLable
            title={'common.editPickList'}
            recordTitle={record?.code}
          />
        ),
        okText: messages['common.save'] as string,
        cancelText: messages['common.cancel'] as string,
        disabled: false,
      },
    };

    setModalProps(modalConfigMap[type] || {});

    if (type === ActionType.ADD) {
      setDataSource([]);
    }
  }, [type, record?.code, messages]);

  useEffect(() => {
    handleSetAppModalConfig();
  }, [handleSetAppModalConfig]);

  const fetchPickListDetail = useCallback(async () => {
    const pickLickCode = record?.code;
    if (!pickLickCode) return;

    const res: any = await dispatch(onGetPickListByCode(pickLickCode));
    if (!res) return;

    const { name, description, configPickListOptions = [] } = res;

    await form.setFieldsValue({ name, description });

    const options = configPickListOptions.map((option: any, index: number) => ({
      ...option,
      id: index + 1,
      index: index + 1,
      value: option.name,
      key: index + 1,
    }));

    setDataSource(options);
  }, [record?.code, dispatch, form]);

  useEffect(() => {
    fetchPickListDetail();
  }, [fetchPickListDetail]);

  const handleSubmit = async (): Promise<void> => {
    switch (type) {
      case ActionType.ADD: {
        handleChangeModalProps({ confirmLoading: true });
        const { name, description } = form.getFieldsValue();
        const configPickListOptions: Array<any> = [];
        for (const option of dataSource || []) {
          if (!option?.name) {
            message.error('Vui lòng nhập đủ thông tin chi tiết danh sách!');
            handleChangeModalProps({ confirmLoading: false });
            return;
          }
          configPickListOptions.push({ name: option.name });
        }
        const payload = {
          name,
          description,
          configPickListOptions,
        };
        const res: any = await dispatch(onCreatePickList(payload));
        if (res) {
          action();
          handleRemoveState();
        }
        handleChangeModalProps({ confirmLoading: false });
        break;
      }
      case ActionType.EDIT: {
        handleChangeModalProps({ confirmLoading: true });
        const { code } = record;
        const { name, description } = form.getFieldsValue();
        const configPickListOptions: Array<any> = [];
        for (const option of dataSource || []) {
          if (!option?.name) {
            message.error('Vui lòng nhập đủ thông tin chi tiết danh sách!');
            handleChangeModalProps({ confirmLoading: false });
            return;
          }
          configPickListOptions.push({ name: option.name });
        }
        const payload = {
          code,
          name,
          description,
          configPickListOptions,
        };
        const res: any = await dispatch(onUpdatePickList(payload));
        if (res) {
          action();
          handleRemoveState();
        }
        handleChangeModalProps({ confirmLoading: false });
        break;
      }
      case ActionType.VIEW: {
        handleRemoveState();
        break;
      }
    }
  };
  const handleClose = (): void => {
    handleRemoveState();
  };
  const handleRemoveState = (): void => {
    form.resetFields();
    setDataSource([]);
    setIsOpen(false);
  };

  const handleCheckFormData = useCallback(
    debounce(() => {
      const optionalFields = ['description'];
      dataSource?.forEach((option: any) => {
        if (!option.value) {
          setDisabled(true);
          return;
        }
      });
      const isValid: boolean = checkValidateForm(form, optionalFields);
      handleChangeModalProps({ disabled: !isValid });
    }, 200),
    [dataSource],
  );

  const handleChangeModalProps = (props: AppModalProps) => {
    setModalProps((prev) => ({ ...prev, ...props }));
  };

  return {
    form,
    modalProps,
    handleSubmit,
    handleClose,
    handleRemoveState,

    disabled,
    setDisabled,
    handleCheckFormData,

    dataSource,
    setDataSource,
  };
};

export default usePickListModal;

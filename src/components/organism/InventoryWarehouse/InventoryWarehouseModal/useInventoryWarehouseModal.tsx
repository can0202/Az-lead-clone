import { Form } from 'antd';
import { debounce } from 'lodash';
import { useEffect, useState } from 'react';
import { useIntl } from 'react-intl';
import { useDispatch } from 'react-redux';

import { AppModalProps } from 'components/molecules/AppModalV3';
import AppTitleLable from 'components/atoms/AppTitleLable';
import {
  onCreateInventoryWareHouse,
  onUpdateInventoryWarehouse,
} from 'redux/actions/InventoryWarehouse';
import { pageSize } from 'shared/constants/AppConst';
import { ActionType } from 'shared/constants/AppVariables';
import { SelectOptionProps } from 'types/object';
import { checkValidateForm } from 'utils/FormUtils';
import { removeState } from 'utils/LocalStore';

const useInventoryWarehouseModal = (
  info: any,
  setIsOpen: (disabled: boolean) => void,
) => {
  const { type, draftString, action } = info;
  const { messages } = useIntl();
  const [form] = Form.useForm();
  const dispatch = useDispatch();
  const [modalConfig, setModalConfig] = useState<AppModalProps>();
  const [initForm, setInitForm] = useState<Array<SelectOptionProps>>([]);
  const [formSearchParams, setFormSearchParams] = useState<{
    page: number;
    pageSize: number;
    isLoadMore: boolean;
    isAlphabet: boolean;
  }>({
    page: 1,
    pageSize: pageSize.LOAD_MORE,
    isLoadMore: true,
    isAlphabet: true,
  });

  useEffect(() => {
    const handleConfigModal = async () => {
      const { record, type } = info;
      switch (type) {
        case ActionType.ADD: {
          setModalConfig({
            title: messages['common.addInventoryWarehouse'] as string,
            okText: messages['common.save'] as string,
            cancelText: messages['common.cancel'] as string,
            disabled: true,
          });
          break;
        }
        case ActionType.EDIT: {
          setModalConfig({
            title: (
              <AppTitleLable
                title={messages['common.editInventoryWarehouse'] as string}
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
          setModalConfig({
            title: (
              <AppTitleLable
                title={messages['common.warehouseInformation'] as string}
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
    const handleSetValueForm = () => {
      const { record, type } = info;
      const forms = record?.form;
      const project = record?.project;
      const formOption = forms
        ? [
            {
              label: forms?.name,
              value: forms?.code,
            },
          ]
        : [];

      setInitForm(formOption);
      form.setFieldsValue({
        name: record?.name,
        project: project?.code,
        form: forms?.code,
      });
    };
    handleConfigModal();
    handleSetValueForm();
  }, [info]);

  const handleSubmit = async () => {
    switch (type) {
      case ActionType.ADD: {
        handleChangeModalProps({
          confirmLoading: true,
        });
        const formData = form.getFieldsValue();
        const res: any = await dispatch(onCreateInventoryWareHouse(formData));
        if (res) {
          action();
          handleRemoveState();
        }
        handleChangeModalProps({
          confirmLoading: false,
        });
        break;
      }
      case ActionType.EDIT: {
        handleChangeModalProps({
          confirmLoading: true,
        });
        const formData = form.getFieldsValue();
        const { record } = info;
        formData.code = record?.code;
        const res: any = await dispatch(onUpdateInventoryWarehouse(formData));
        if (res) {
          action();
          handleRemoveState();
        }
        handleChangeModalProps({
          confirmLoading: false,
        });
        break;
      }
      case ActionType.VIEW: {
        action();
        handleRemoveState();
        break;
      }
      default: {
        break;
      }
    }
  };
  const handleRemoveState = async (): Promise<void> => {
    removeState([draftString]);
  };
  const handleClose = async () => {
    handleRemoveState();
    setIsOpen(false);
  };

  const handleFieldsChange = debounce(() => {
    const optionalFields = [];
    const isValid = checkValidateForm(form, optionalFields);
    handleChangeModalProps({ disabled: !isValid });
  }, 250);

  const handleChangeModalProps = (values: AppModalProps) => {
    setModalConfig((prev) => ({ ...prev, ...values }));
  };
  return {
    form,
    handleSubmit,
    handleClose,
    handleFieldsChange,
    modalConfig,

    initForm,
    formSearchParams,
  };
};

export default useInventoryWarehouseModal;

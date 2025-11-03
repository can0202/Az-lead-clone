import { useCallback, useEffect, useState } from 'react';
import { useIntl } from 'react-intl';
import { Form } from 'antd';
import { useDispatch } from 'react-redux';
import { debounce } from 'lodash';

import { ActionType } from 'shared/constants/AppVariables';
import AppTitleLable from 'components/atoms/AppTitleLable';
import { checkValidateForm } from 'utils/FormUtils';
import { onCreateWorkflow, onUpdateWorkflow } from 'redux/actions/Workflow';
import { AppModalProps } from 'components/molecules/AppModalV3';

const useWorkFlowModal = (info: any, setIsOpen: (isOpen: boolean) => void) => {
  const dispatch = useDispatch();
  const { type, record, action } = info;
  const { messages } = useIntl();
  const [form] = Form.useForm();
  const [dataSource, setDataSource] = useState<Array<any>>([]);
  const [modalProps, setModalProps] = useState<AppModalProps>();

  const handleSetModalInfo = (type: string) => {
    switch (type) {
      case ActionType.ADD: {
        handleChangeModalProps({
          title: messages['common.addWorkflow'] as string,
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
              title={'common.editWorkflow'}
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
              title={'common.viewDetailWorkflow'}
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
      handleSetModalInfo(type);
    }
  }, [info]);

  const handleSubmit = async (): Promise<void> => {
    switch (type) {
      case ActionType.ADD: {
        handleChangeModalProps({
          confirmLoading: true,
        });
        const { name, description } = form.getFieldsValue();
        const workflowDetails: Array<any> = [];
        dataSource?.map((item: any) => {
          workflowDetails?.push({
            name: item?.value,
            color: item?.color ?? '#000000',
          });
        });
        const payload = {
          name: name,
          description: description,
          workflowDetails: workflowDetails,
        };
        const res: any = await dispatch(onCreateWorkflow(payload));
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
        const { name, description } = form.getFieldsValue();
        const updateWorkflowDetails: Array<any> = [];
        dataSource?.map((item: any) => {
          updateWorkflowDetails?.push({
            code: item?.code,
            name: item?.value,
            color: item?.color || '#000000',
          });
        });
        const payload = {
          code: record?.code,
          name: name,
          description: description,
          updateWorkflowDetails: updateWorkflowDetails,
        };
        const res: any = await dispatch(onUpdateWorkflow(payload));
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
      const isValid = checkValidateForm(form, optionalFields);
      handleChangeModalProps({ disabled: !isValid });
    }, 200),
    [form],
  );

  const handleChangeModalProps = (props: AppModalProps) => {
    setModalProps((prev) => ({ ...prev, ...props }));
  };

  return {
    modalProps,
    form,
    dataSource,
    setDataSource,
    handleCheckFormData,
    handleClose,
    handleSubmit,
  };
};

export default useWorkFlowModal;

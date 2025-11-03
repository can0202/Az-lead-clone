import { useCallback, useEffect, useState } from 'react';
import { useIntl } from 'react-intl';
import { Form, message } from 'antd';
import { useDispatch } from 'react-redux';
import { debounce } from 'lodash';

import { ActionType } from 'shared/constants/AppVariables';
import AppTitleLable from 'components/atoms/AppTitleLable';
import { onCreateProject, onUpdateProject } from 'redux/actions/Project';
import { dateTimeFormat } from 'shared/constants/AppConst';
import { checkValidateForm } from 'utils/FormUtils';
import { AppModalProps } from 'components/molecules/AppModalV3';
import { SPLIT_CHARACTER } from 'redux/actions/Customer';

const useProjectModal = (
  info: any,
  isOpen: boolean,
  setIsOpen: (isOpen: boolean) => void,
) => {
  const dispatch = useDispatch();
  const { type, record, action } = info;
  const { messages } = useIntl();
  const [form] = Form.useForm();
  const [dataSource, setDataSource] = useState<Array<any>>([]);
  const [modalProps, setModalProps] = useState<AppModalProps>({
    title: <></>,
    okText: '',
    onOk: () => {},
    cancelText: '',
    onCancel: () => {
      setIsOpen(false);
      handleRemoveState();
    },
    width: 480,
    onClosable: () => {
      setIsOpen(false);
      handleRemoveState();
    },
  });
  const [fileList, setFileList] = useState<Array<any>>([]);

  const handleSubmit = async () => {
    const { name, workflow, startDate, endDate, description } =
      form.getFieldsValue();
    const workflowCode = workflow;
    const codeProject = record?.code;
    let check = false;

    const projectMembers = dataSource?.map((item) => {
      const codes = item?.employee?.value?.split(SPLIT_CHARACTER);
      if (!item.position || !item.employee) check = true;
      return {
        employee: item?.employee
          ? {
              code: codes?.[0] || '',
              department: { code: codes?.[1] || '' },
              position: { code: codes?.[2] || '' },
            }
          : null,
        positionInProject: item?.position
          ? { code: item?.position?.value }
          : null,
      };
    });

    if (check) {
      handleChangeModalProps({ confirmLoading: false });
      message.error('Vui lòng nhập đủ thông tin nhân sự và phòng ban!');
      return;
    }

    const payload = {
      ...(type === ActionType.EDIT && { code: codeProject }),
      name,
      workflow: { code: workflowCode },
      startDate: startDate ? startDate.format(dateTimeFormat[1]) : null,
      endDate: endDate ? endDate.format(dateTimeFormat[1]) : null,
      description,
      projectMembers,
      fileAttachments: fileList?.map((item) => ({ id: item?.uid })),
    };

    handleChangeModalProps({ confirmLoading: true });

    let res;
    switch (type) {
      case ActionType.ADD:
        res = await dispatch(onCreateProject(payload));
        break;
      case ActionType.EDIT:
        res = await dispatch(onUpdateProject(payload));
        break;
      case ActionType.VIEW:
        handleRemoveState();
        setIsOpen(false);
        handleChangeModalProps({ open: false });
        return;
      default:
        return;
    }

    if (res) {
      action();
      handleRemoveState();
      setIsOpen(false);
    }

    handleChangeModalProps({ open: !res, confirmLoading: false });
  };

  const handleSetModalInfo = (type: string) => {
    switch (type) {
      case ActionType.ADD: {
        handleChangeModalProps({
          title: messages['common.addProject'] as string,
          okText: messages['common.save'] as string,
          cancelText: messages['common.cancel'] as string,
          disabled: true,
          width: 1200,
        });
        break;
      }
      case ActionType.EDIT:
        handleChangeModalProps({
          title: (
            <AppTitleLable
              title={'common.editProject'}
              recordTitle={record?.code}
            />
          ),
          okText: messages['common.save'] as string,
          cancelText: messages['common.cancel'] as string,
          disabled: false,
          width: 1200,
        });
        break;
      case ActionType.VIEW:
        handleChangeModalProps({
          title: (
            <AppTitleLable
              title={'common.viewDetailProject'}
              recordTitle={record?.code}
            />
          ),
          okText: messages['common.close'] as string,
          cancelText: '',
          disabled: false,
          width: 720,
        });
        break;
    }
  };

  useEffect(() => {
    if (info && isOpen) {
      const { type } = info;
      handleSetModalInfo(type);
    }
  }, [isOpen, info]);

  const handleRemoveState = (): void => {
    setTimeout(() => {
      form.resetFields();
      setDataSource([]);
      setFileList([]);
    }, 200);
  };

  const handleChangeModalProps = (values: AppModalProps) => {
    setModalProps((pre) => {
      return { ...pre, ...values };
    });
  };

  const handleCheckFormData = useCallback(
    debounce(() => {
      const optionalFields = ['description'];
      const isValid = checkValidateForm(form, optionalFields);
      handleChangeModalProps({ disabled: !isValid });
    }, 300),
    [form],
  );

  return {
    modalProps,
    form,
    dataSource,
    setDataSource,
    handleCheckFormData,
    fileList,
    setFileList,
    handleSubmit,
  };
};

export default useProjectModal;

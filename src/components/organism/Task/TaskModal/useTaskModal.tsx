import { Form } from 'antd';
import { useCallback, useEffect, useState } from 'react';
import { useIntl } from 'react-intl';
import { useDispatch } from 'react-redux';

import { AppModalProps } from 'components/molecules/AppModalV3';
import AppTitleLable from 'components/atoms/AppTitleLable';
import { onCreateTask, onUpdateTask } from 'redux/actions/Task';
import { dateTimeFormat } from 'shared/constants/AppConst';
import { ActionType } from 'shared/constants/AppVariables';
import { getUrlFromEditorHtml } from 'utils/StringHelper';

const useTaskModal = (info: any, setIsOpen: (isOpen: boolean) => void) => {
  const dispatch = useDispatch();
  const [form] = Form.useForm();
  const { type, record, action } = info;
  const { messages } = useIntl();
  const [fileAttachments, setFileAttachments] = useState<any[]>([]);
  const [hasAction, setHasAction] = useState(false);
  const [isError, setIsError] = useState(false);
  const handleRemoveState = async () => {
    if ((type == ActionType.VIEW && hasAction) || type != ActionType.VIEW) {
      action();
    }
    setIsOpen(false);
    setFileAttachments([]);
    setHasAction(false);
    setIsError(false);
  };

  const handleSubmit = async () => {
    switch (type) {
      case ActionType.ADD: {
        setModalInfo((pre) => ({
          ...pre,
          confirmLoading: true,
        }));
        const {
          name,
          project,
          progress,
          workflowStatus,
          parentTask,
          startDate,
          endDate,
          jobType,
          priority,
          customers,
          inventories,
          description,
          reporters,
          assignees,
          specialStaffInCharges,
          specialStaffInChargesExtra,
          checkbox,
        } = form.getFieldsValue();
        const editorUrls = getUrlFromEditorHtml(description);
        const validFiles =
          fileAttachments?.filter((item: any) => item?.status === 'done') || [];

        const reqParams = {
          name,
          project: project ? { code: project.toString() } : null,
          progress: progress,
          workflowStatus: workflowStatus
            ? { code: workflowStatus.toString() }
            : null,
          parentTask: parentTask ? { code: parentTask.toString() } : null,
          startDate: startDate ? startDate?.format(dateTimeFormat[1]) : null,
          endDate: endDate ? endDate?.format(dateTimeFormat[1]) : null,
          jobType: jobType ? { code: jobType.toString() } : null,
          priority: priority ? { code: priority.toString() } : null,
          description: description,
          customers: customers
            ? customers?.map((code: string) => {
                return { code: code };
              })
            : [],
          inventories: inventories
            ? inventories.map((code: string) => {
                return { code: code };
              })
            : [],
          reporters: reporters
            ? reporters?.map((code: string) => {
                return { code: code };
              })
            : [],
          assignees: assignees
            ? assignees.map((code: string) => {
                return { code: code };
              })
            : [],
          specialStaffInCharges:
            specialStaffInCharges && checkbox
              ? specialStaffInCharges?.map((code: string) => {
                  return { code: code };
                })
              : [],
          specialStaffInChargesExtra:
            specialStaffInChargesExtra && checkbox
              ? specialStaffInChargesExtra.map((code: string) => {
                  return { code: code };
                })
              : [],
          fileAttachments: validFiles ?? [],
          editorUrls: editorUrls ?? [],
        };
        const res: any = await dispatch(onCreateTask(reqParams));
        if (res) {
          handleRemoveState();
        }
        setModalInfo((pre) => ({
          ...pre,
          confirmLoading: false,
        }));
        break;
      }
      case ActionType.EDIT: {
        setModalInfo((pre) => ({
          ...pre,
          confirmLoading: true,
        }));

        const {
          name,
          project,
          progress,
          workflowStatus,
          parentTask,
          startDate,
          endDate,
          jobType,
          priority,
          customers,
          inventories,
          description,
          reporters,
          assignees,
          specialStaffInCharges,
          specialStaffInChargesExtra,
          checkbox,
        } = form.getFieldsValue();
        const editorUrls = getUrlFromEditorHtml(description);
        const validFiles =
          fileAttachments?.filter((item: any) => item?.status === 'done') || [];
        const reqParams = {
          code: record.code,
          name,
          project: project ? { code: project.toString() } : null,
          progress: progress,
          workflowStatus: workflowStatus
            ? { code: workflowStatus.toString() }
            : null,
          parentTask: parentTask ? { code: parentTask.toString() } : null,
          startDate: startDate ? startDate?.format(dateTimeFormat[1]) : null,
          endDate: endDate ? endDate?.format(dateTimeFormat[1]) : null,
          jobType: jobType ? { code: jobType.toString() } : null,
          priority: priority ? { code: priority.toString() } : null,
          customers: customers
            ? customers?.map((code: string) => {
                return { code: code };
              })
            : [],
          inventories: inventories
            ? inventories.map((code: string) => {
                return { code: code };
              })
            : [],
          description: description,
          fileAttachments: validFiles ?? [],
          reporters: reporters
            ? reporters?.map((code: string) => {
                return { code: code };
              })
            : [],
          assignees: assignees
            ? assignees.map((code: string) => {
                return { code: code };
              })
            : [],
          specialStaffInCharges:
            specialStaffInCharges && checkbox
              ? specialStaffInCharges?.map((code: string) => {
                  return { code: code };
                })
              : [],
          specialStaffInChargesExtra:
            specialStaffInChargesExtra && checkbox
              ? specialStaffInChargesExtra.map((code: string) => {
                  return { code: code };
                })
              : [],
          editorUrls: editorUrls ?? [],
        };
        const res: any = await dispatch(onUpdateTask(reqParams));
        if (res) {
          handleRemoveState();
        }
        setModalInfo((pre) => ({
          ...pre,
          confirmLoading: false,
        }));
        break;
      }
      case ActionType.VIEW: {
        handleRemoveState();
        break;
      }
    }
  };

  const handleClosable = async () => {
    if (type == ActionType.VIEW && hasAction) {
      action();
    }
    setIsOpen(false);
    setFileAttachments([]);
    setHasAction(false);
    setIsError(false);
  };

  const [modalInfo, setModalInfo] = useState<AppModalProps>();

  const handleSetInitialModal = (
    type: string,
    record: any,
    isError: boolean,
  ) => {
    switch (type) {
      case ActionType.VIEW: {
        setModalInfo((pre) => ({
          ...pre,
          open: true,
          title: (
            <AppTitleLable
              title={'common.taskInfo'}
              recordTitle={record?.code}
            />
          ),
          okText: messages['common.close'] as string,
          cancelText: '',
          disabled: false,
        }));
        break;
      }
      case ActionType.ADD: {
        setModalInfo((pre) => ({
          ...pre,
          open: true,
          title: messages['common.addTask'] as string,
          okText: messages['common.save'] as string,
          cancelText: messages['common.cancel'] as string,
          disabled: true,
        }));
        break;
      }
      case ActionType.EDIT: {
        setModalInfo((pre) => ({
          ...pre,
          open: true,
          title: (
            <AppTitleLable
              title={'common.editTask'}
              recordTitle={record?.code}
            />
          ),
          okText: isError ? undefined : (messages['common.save'] as string),
          cancelText: isError
            ? (messages['common.close'] as string)
            : (messages['common.cancel'] as string),
          onOk: isError ? undefined : pre?.onOk,
          disabled: false,
        }));
        break;
      }
    }
  };

  useEffect(() => {
    const { type, record } = info;
    handleSetInitialModal(type, record, isError);
  }, [info, isError]);

  const handleChangeModalProps = useCallback((props: AppModalProps) => {
    setModalInfo((pre) => ({
      ...pre,
      ...props,
    }));
  }, []);

  return {
    form,
    modalInfo,
    setModalInfo,
    handleSubmit,
    handleClosable,
    handleRemoveState,
    fileAttachments,
    setFileAttachments,
    setIsError,
    setHasAction,
    handleChangeModalProps,
  };
};

export default useTaskModal;

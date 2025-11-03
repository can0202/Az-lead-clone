import { FormInstance } from 'antd';
import { debounce } from 'lodash';
import { useCallback, useEffect, useState } from 'react';
import { useDispatch } from 'react-redux';

import { AppModalProps } from 'components/molecules/AppModalV3';
import { onGetTasksDetail } from 'redux/actions/Task';
import { APIResponse } from 'types/models/Common';
import { createImageJson } from 'utils/FileHelper';
import { checkValidateForm } from 'utils/FormUtils';

const useTaskAddAndUpdate = (
  form: FormInstance,
  info: any,
  setFileAttachments: (fileAttachments: any[]) => void,
  handleChangeModalProps: (values: AppModalProps) => void,
) => {
  const dispatch = useDispatch();
  const [res, setRes] = useState<APIResponse>(null);
  const [isChecked, setIsChecked] = useState<boolean>(false);
  const [projectCode, setProjectCode] = useState<string>();
  const [taskDetail, setTaskDetail] = useState<any>(null);
  const [loading, setLoading] = useState<boolean>(true);
  useEffect(() => {
    if (!taskDetail) return;
    const projectCode = taskDetail?.project?.code ?? '';
    setProjectCode(projectCode);
    const files: Array<any> = [];
    const fileAttachments: Array<any> = taskDetail?.fileAttachments ?? [];
    fileAttachments?.map((item: any) => {
      const { id, url, fileName, extention, type } = item;
      const newFile =
        createImageJson(id, url, fileName, extention, type) ?? null;
      if (newFile) files.push(newFile);
    });
    setFileAttachments(files);
    setLoading(false);
  }, [taskDetail]);

  const fetchTaskDetails = async (code: string) => {
    if (!code) {
      setTaskDetail(null);
      setLoading(false);
      return;
    }
    const res: any = await dispatch(onGetTasksDetail(code));

    const data = res?.data;
    setRes(res);
    setTaskDetail(data);
    setLoading(false);
  };

  useEffect(() => {
    const { record } = info;
    fetchTaskDetails(record?.code);
  }, [info]);

  const handleFieldsChangeDebound = () => {
    const optionalFields = [
      'parentTask',
      'workflowStatus',
      'startDate',
      'endDate',
      'progress',
      'priority',
      'jobType',
      'inventories',
      'customers',
      'description',
      'fileAttachments',
      'assignees',
      'reporters',
      'specialStaffInCharges',
      'specialStaffInChargesExtra',
      'checkbox',
    ];
    const isValid = checkValidateForm(form, optionalFields);
    handleChangeModalProps({ disabled: !isValid });
  };

  const handleFieldsChange = useCallback(
    debounce(() => handleFieldsChangeDebound(), 200),
    [],
  );

  return {
    res,
    loading,
    projectCode,
    setProjectCode,
    taskDetail,
    handleFieldsChange,
    isChecked,
    setIsChecked,
  };
};
export default useTaskAddAndUpdate;

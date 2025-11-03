import { useEffect, useState } from 'react';
import { useDispatch } from 'react-redux';
import dayjs from 'dayjs';
import { FormInstance } from 'antd';

import { ActionType } from 'shared/constants/AppVariables';
import { dateTimeFormat, pageSize } from 'shared/constants/AppConst';
import { createImageJson } from 'utils/FileHelper';
import { onGetProjectDetail } from 'redux/actions/Project';

const useProjectAndUpdate = (
  projectCode: string,
  form: FormInstance,
  info: any,
  setFileList: (fileList: any) => void,
  setDataSource: (dataSource: any) => void,
) => {
  const { type } = info;
  const dispatch = useDispatch();
  const [loading, setLoading] = useState(false);
  const [searchParams, setSearchParams] = useState({
    page: 1,
    pageSize: pageSize.LOAD_MORE,
    isLoadMore: true,
  });
  const [projectDetail, setProjectDetail] = useState<any>();

  const fetchProjectDetails = async (projectCode: string) => {
    setLoading(true);
    if (!projectCode) {
      setProjectDetail(null);
      setDataSource([]);
      setFileList([]);
      setLoading(false);
      return;
    }
    const res: any = (await dispatch(onGetProjectDetail(projectCode))) ?? {};
    const dataSource: any = [];
    if (res) {
      const fileAttachmentIds: Array<any> = [];
      if (type === ActionType.EDIT) {
        const newFileList: Array<any> = [];
        const fileAttachment: Array<any> = res?.fileAttachments ?? [];
        fileAttachment.map((item: any) => {
          const { id, url, fileName, extension, type } = item;
          newFileList?.push(
            createImageJson(id, url, fileName, extension, type),
          );
          fileAttachmentIds?.push({
            id: id,
          });
        });
        setFileList(newFileList);
      }
      res?.projectMembers?.forEach((item: any, index: any) => {
        dataSource.push({
          key: index,
          index: index + 1,
          hasLeftDepartment: item?.employee?.hasLeftDepartment,
          employee: item?.employee
            ? {
                ...item?.employee,
                label: item?.employee?.name,
                value: item?.employee?.code,
              }
            : null,
          position: item?.positionInProject
            ? {
                ...item?.positionInProject,
                label: item?.positionInProject?.name,
                value: item?.positionInProject?.code,
              }
            : null,
          id: index + 1,
        });
      });
      setDataSource(dataSource);
      form.setFieldsValue({
        name: res?.name,
        workflow: res?.workflow?.code,
        description: res?.description,
        startDate: res?.startDate
          ? dayjs(res?.startDate, dateTimeFormat[1])
          : undefined,
        endDate: res?.endDate
          ? dayjs(res?.endDate, dateTimeFormat[1])
          : undefined,
      });
      setLoading(false);
    }
    setProjectDetail(res);
  };

  useEffect(() => {
    fetchProjectDetails(projectCode);
  }, [projectCode]);
  return {
    projectDetail,
    loading,
    searchParams,
  };
};

export default useProjectAndUpdate;

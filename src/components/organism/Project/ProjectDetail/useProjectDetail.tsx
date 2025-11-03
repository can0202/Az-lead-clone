import { Tooltip } from 'antd';
import { useEffect, useState } from 'react';
import { useDispatch } from 'react-redux';

import AppText from 'components/atoms/AppText';
import { onGetProjectDetail } from 'redux/actions/Project';

const useProjectDetail = (projectCode: string) => {
  const dispatch = useDispatch();
  const [loading, setLoading] = useState(false);
  const [dataSource, setDataSource] = useState<any>([]);
  const [projectDetail, setProjectDetail] = useState<any>();

  const columns: any = [
    {
      title: 'STT',
      dataIndex: 'index',
      width: 50,
      align: 'center',
    },
    {
      title: 'Nhân sự',
      dataIndex: 'employee',
      width: 200,
      render(_: any, record: any) {
        const label = record?.employee?.label ?? '';
        const hasLeftDepartment = record?.hasLeftDepartment;
        return (
          <Tooltip title={label}>
            <AppText ellipsis disabled={hasLeftDepartment}>
              {label}
            </AppText>
          </Tooltip>
        );
      },
    },
    {
      title: 'Chức danh trong dự án',
      dataIndex: 'position',
      width: 200,
      render: (_: any, record: any) => {
        const hasLeftDepartment = record?.hasLeftDepartment;
        const label = record?.positionInProject?.name ?? '';
        return (
          <Tooltip title={label}>
            <AppText ellipsis disabled={hasLeftDepartment}>
              {label}
            </AppText>
          </Tooltip>
        );
      },
    },
  ];
  const fetchProjectDetails = async (projectCode: string) => {
    setLoading(true);
    const res: any = await dispatch(onGetProjectDetail(projectCode));
    console.log('re fetchProjectDetailss', res);
    const dataSource: any = [];
    if (res) {
      res?.projectMembers?.forEach((item: any, index: any) => {
        const employeeLabel = `${item?.employee?.name}  - ${item?.employee?.position?.name} - ${item?.employee?.department?.name}`;
        dataSource.push({
          ...item,
          key: index,
          index: index + 1,
          hasLeftDepartment: item?.employee?.hasLeftDepartment,
          employee: item?.employee
            ? {
                label: employeeLabel,
                value: item?.employee?.code,
              }
            : null,
          position: item?.positionInProject
            ? {
                label: item?.positionInProject?.name,
                value: item?.positionInProject?.code,
              }
            : null,
          id: index + 1,
        });
      });
      setDataSource(dataSource);
      setProjectDetail(res);
    }
    setLoading(false);
  };

  useEffect(() => {
    fetchProjectDetails(projectCode);
  }, [projectCode]);

  return {
    loading,
    columns,
    projectDetail,
    dataSource,
  };
};

export default useProjectDetail;

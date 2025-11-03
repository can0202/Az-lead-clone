import { message, Tooltip } from 'antd';
import { useIntl } from 'react-intl';

import AppActionContainer from 'components/atoms/AppActionContainer';
import AppText from 'components/atoms/AppText';

const useStaffInvolvedTable = (
  dataSource: Array<any>,
  setDataSource: (dataSource: Array<any>) => void,
) => {
  const { messages } = useIntl();

  const columns: any = [
    {
      title: 'STT',
      dataIndex: 'index',
      render: (text: any, record: any) => {
        return <div>{record?.key + 1}</div>;
      },
      width: 50,
      align: 'center',
    },
    {
      index: '1',
      title: messages['common.employee'] as string,
      dataIndex: 'employee',
      width: 150,
      ellipsis: {
        showTitle: false,
      },
      editable: true,
      render(_: any, record: any) {
        const employee = record?.employee;
        const label = employee
          ? `${employee?.name} - ${employee?.position?.name} - ${employee?.department?.name}`
          : '';
        return (
          <Tooltip title={label}>
            <AppText disabled={record?.hasLeftDepartment} ellipsis>
              {label}
            </AppText>
          </Tooltip>
        );
      },
    },
    {
      index: '2',
      title: messages['common.positionInTheProject'] as string,
      dataIndex: 'position',
      width: 150,
      ellipsis: {
        showTitle: false,
      },
      editable: true,
      render(_: any, record: any) {
        return (
          <Tooltip title={record?.position?.label ?? ''}>
            <AppText disabled={record?.hasLeftDepartment} ellipsis>
              {record?.position?.label ?? ''}
            </AppText>
          </Tooltip>
        );
      },
    },
    {
      index: '3',
      fixed: 'right',
      title: 'Thao tác',
      dataIndex: 'action',
      width: 50,
      align: 'center',
      render: (_: any, record: { key: React.Key }) => (
        <AppActionContainer
          variant="delete"
          onClick={() => handleDelete(record.key)}
        />
      ),
    },
  ];

  const handleAddPosition = () => {
    const hasEmpty = dataSource?.some(
      (item) => !item?.employee || !item?.position,
    );
    if (hasEmpty) {
      message.error('Vui lòng nhập đầy đủ thông tin của hàng hiện tại');
      return;
    }
    const newData: any = {
      key: 0,
      code: 0,
      index: 0,
      employee: '',
      position: '',
    };
    const newDataSource = dataSource?.map((item) => {
      return {
        ...item,
        key: item?.key + 1,
        index: item?.key + 1,
      };
    });
    setDataSource([newData, ...newDataSource]);
  };

  const handleDelete = (key: React.Key) => {
    let newData = dataSource.filter((item) => item.key !== key);
    newData = newData.map((item, index) => {
      return {
        ...item,
        key: index,
        index: index,
      };
    });
    setDataSource(newData);
  };

  const handleSave = (row: any) => {
    const newData = [...dataSource];
    const index = newData.findIndex((item) => row.key === item.key);
    const item = newData[index];
    newData.splice(index, 1, {
      ...item,
      ...row,
    });
    setDataSource(newData);
  };
  return {
    columns,
    handleAddPosition,
    handleSave,
  };
};

export default useStaffInvolvedTable;

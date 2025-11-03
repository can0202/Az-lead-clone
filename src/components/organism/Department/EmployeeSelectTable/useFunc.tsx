import { Button, message, Tooltip } from 'antd';
import { useEffect, useState } from 'react';
import { useIntl } from 'react-intl';

import AppControlAction from 'components/atoms/AppControlAction';

const useEmployeeSelectTable = (
  dataSource: Array<any>,
  setDataSource: (dataSource: Array<any>) => void,
) => {
  const { messages } = useIntl();
  const [count, setCount] = useState(0);

  const columns: any = [
    {
      title: 'STT',
      dataIndex: 'index',
      align: 'center',
      render: (text: any, record: any) => {
        return <div>{record?.key + 1}</div>;
      },
      width: 50,
    },
    {
      index: '1',
      title: messages['common.personnel'] as string,
      dataIndex: 'employee',
      width: 200,
      ellipsis: {
        showTitle: false,
      },
      editable: true,
      render(_: any, record: any) {
        return (
          <Tooltip title={record?.employee?.label ?? ''}>
            <div className="ellipsis-text">{record?.employee?.label ?? ''}</div>
          </Tooltip>
        );
      },
    },
    {
      index: '2',
      title: messages['common.position'] as string,
      dataIndex: 'position',
      width: 200,
      ellipsis: {
        showTitle: false,
      },
      editable: true,
      render(_: any, record: any) {
        return (
          <Tooltip title={record?.position?.label ?? ''}>
            <div className="ellipsis-text">{record?.position?.label ?? ''}</div>
          </Tooltip>
        );
      },
    },
    {
      index: '3',
      title: 'Thao tác',
      dataIndex: 'action',
      width: 100,
      align: 'center',
      render: (_: any, record: { key: React.Key }) => (
        <div style={{ textAlign: 'center' }}>
          <div onClick={() => handleDelete(record.key)}>
            <AppControlAction variant="delete" />
          </div>
        </div>
      ),
    },
  ];

  useEffect(() => {
    setCount(dataSource.length);
  }, [dataSource]);

  const handleAddPosition = () => {
    const hasEmpty = dataSource.some(
      (item) => !item?.employee || !item?.position,
    );
    if (hasEmpty) {
      message.error('Vui lòng nhập đầy đủ thông tin của hàng hiện tại');
      return;
    }
    const newData: any = {
      code: count,
      employee: '',
      position: '',
    };
    let newDataSource = [newData, ...dataSource];
    newDataSource = newDataSource?.map((item, index) => {
      return {
        ...item,
        key: index,
        index: index,
      };
    });
    setDataSource(newDataSource);
    setCount((pre) => pre + 1);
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

export default useEmployeeSelectTable;

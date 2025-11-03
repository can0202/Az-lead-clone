import { Button, Rate, Tooltip } from 'antd';
import { FormInstance } from 'antd/lib';
import { useEffect, useState } from 'react';
import { useIntl } from 'react-intl';

import AppControlAction from 'components/atoms/AppControlAction';
import AppActionContainer from 'components/atoms/AppActionContainer';

const usePositionDetailTable = (
  form: FormInstance,
  dataSource: Array<any>,
  setDataSource: (dataSource: Array<any>) => void,
) => {
  const { messages } = useIntl();
  const [count, setCount] = useState(dataSource.length);

  const columns: any = [
    {
      index: 'stt',
      title: 'STT',
      dataIndex: 'index',
      align: 'center',
      width: 40,
      render: (_: any, record: any, index: any) => index + 1,
    },
    {
      index: '1',
      title: messages['common.department'] as string,
      dataIndex: 'department',
      width: 200,
      ellipsis: {
        showTitle: false,
      },
      editable: true,
      render(_: any, record: any) {
        return (
          <Tooltip title={record?.department?.label ?? ''}>
            <div className="ellipsis-text">
              {record?.department?.label ?? ''}
            </div>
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
      title: 'Thao tác',
      dataIndex: 'action',
      align: 'center',
      width: 60,
      render: (_, record: { key: React.Key }) => (
        <AppActionContainer
          variant="delete"
          onClick={() => handleDelete(record.key)}
        />
      ),
    },
  ];

  useEffect(() => {
    setCount(dataSource?.length);
  }, [dataSource]);

  const handleAddPosition = () => {
    const newData: any = {
      key: count + 1,
      department: '',
      position: '',
    };
    const newDataSource = [...dataSource, newData];
    form.setFieldsValue({
      workSpacesDatasource: newDataSource,
    });
    setDataSource(newDataSource);
    setCount(count + 1);
    setCount((pre) => pre + 1);
  };

  const handleDelete = (key: React.Key) => {
    const newData = dataSource.filter((item) => item.key !== key);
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

export default usePositionDetailTable;

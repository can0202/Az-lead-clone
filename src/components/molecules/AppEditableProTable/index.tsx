import { PlusOutlined } from '@ant-design/icons';
import type { ActionType, ProColumns } from '@ant-design/pro-components';
import { EditableProTable } from '@ant-design/pro-components';
import { Button, Form, Space } from 'antd';
import React, { useRef, useState } from 'react';

import AppButton from 'components/atoms/AppButton';

import styles from './styles.module.scss';

const waitTime = (time: number = 100) => {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve(true);
    }, time);
  });
};

type DataSourceType = {
  id: React.Key;
  title?: string;
  labels?: {
    key: string;
    label: string;
  }[];
  state?: string;
  created_at?: number;
  children?: DataSourceType[];
};

const defaultData: DataSourceType[] = [
  {
    id: 624748504,
    title: 'Anh Nô Vui Tính',
    state: 'open',
    created_at: 1590486176000,
  },
  {
    id: 624691229,
    title: 'Lập trình không vui',
    state: 'closed',
    created_at: 1590481162000,
  },
];

const AppEditableProTable = () => {
  const columns: ProColumns<DataSourceType>[] = [
    {
      title: 'Tên',
      dataIndex: 'title',
      formItemProps: {
        rules: [
          {
            required: true,
            message: 'Vui lòng chọn tên',
          },
        ],
      },
      width: '30%',
    },
    {
      title: 'Trạng thái',
      key: 'state',
      dataIndex: 'state',
      valueType: 'select',
      valueEnum: {
        all: { text: 'Bình thường', status: 'Default' },
        open: {
          text: 'Không tốt',
          status: 'Error',
        },
        closed: {
          text: 'Khá tốt',
          status: 'Success',
        },
      },
    },
    {
      title: 'Thuộc tính',
      valueType: 'option',
      width: 250,
      render: (text, record, _, action) => [
        <a
          key="editable"
          onClick={() => {
            action?.startEditable?.(record.id);
          }}
        >
          Chỉnh sửa
        </a>,
        // <EditableProTable.RecordCreator
        //   key='copy'
        //   record={{
        //     ...record,
        //     id: (Math.random() * 1000000).toFixed(0),
        //   }}
        // >
        //   <a>Nhân bản</a>
        // </EditableProTable.RecordCreator>,
        <a
          key="delete"
          onClick={() => {
            setDataSource(dataSource.filter((item) => item.id !== record.id));
          }}
        >
          Xóa
        </a>,
      ],
    },
  ];
  const actionRef = useRef<ActionType>();
  const [editableKeys, setEditableRowKeys] = useState<React.Key[]>([]);
  const [dataSource, setDataSource] = useState<readonly DataSourceType[]>([]);
  const [form] = Form.useForm();
  return (
    <>
      <Space>
        <AppButton
          type="primary"
          style={{ marginBottom: 16 }}
          onClick={() => {
            actionRef.current?.addEditRecord?.({
              id: (Math.random() * 1000000).toFixed(0),
              title: '',
            });
          }}
        >
          Thêm hàng
        </AppButton>
        {/* <Button
          key='rest'
          onClick={() => {
            form.resetFields();
          }}
        >
          Reset
        </Button> */}
      </Space>

      <EditableProTable<DataSourceType>
        rowKey="id"
        scroll={{
          x: 960,
        }}
        actionRef={actionRef}
        // headerTitle='Header Title'
        maxLength={5}
        className={styles.appEditableProTable}
        style={{ padding: '0' }}
        recordCreatorProps={false}
        columns={columns}
        request={async () => ({
          data: defaultData,
          total: 3,
          success: true,
        })}
        value={dataSource}
        onChange={setDataSource}
        editable={{
          form,
          editableKeys,
          onSave: async () => {
            await waitTime(2000);
          },
          onChange: setEditableRowKeys,
          actionRender: (row, config, dom) => [dom.save, dom.cancel],
        }}
      />
    </>
  );
};

export default AppEditableProTable;

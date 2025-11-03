import { text } from 'stream/consumers';

import { PlusOutlined } from '@ant-design/icons';
import type { ActionType, ProColumns } from '@ant-design/pro-components';
import { EditableProTable } from '@ant-design/pro-components';
import { Button, Form, Space } from 'antd';
import React, { useEffect, useRef, useState } from 'react';
import { useDispatch } from 'react-redux';

import AppSelect from 'components/atoms/AppSelect';
import AppSelectLoadMore from 'components/atoms/AppSelectLoadMore';
import { onGetRoles } from 'redux/actions/Roles';
import { pageSize } from 'shared/constants/AppConst';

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
    title: 'Lê Văn A',
    labels: [{ key: 'woman', label: '川妹子' }],
    state: 'open',
    created_at: 1590486176000,
  },
  {
    id: 624691229,
    title: 'Nguyễn Văn B',
    labels: [{ key: 'man', label: '西北汉子' }],
    state: 'closed',
    created_at: 1590481162000,
  },
];

const ProjectInlineTable: React.FC = () => {
  const actionRef = useRef<ActionType>();
  const dispatch = useDispatch();
  const [editableKeys, setEditableRowKeys] = useState<React.Key[]>([]);
  const [dataSource, setDataSource] = useState<readonly DataSourceType[]>([]);
  const [roleOptions, setRoleOptions] = useState([]);
  const [form] = Form.useForm();
  const rolesSearchParams = {
    page: 1,
    pageSize: pageSize.LOAD_MORE,
    isLoadMore: true,
    isAlphabet: true,
  };

  useEffect(() => {
    const fetchRoles = async () => {
      const res: any = await dispatch(onGetRoles(rolesSearchParams));
      const elements: Array<any> = res?.elements || [];

      const roleOptions: Array<any> = elements?.map((item) => ({
        ...item,
        text: item?.name,
        label: item?.name,
        value: item?.code,
      }));
      setRoleOptions(roleOptions);
    };
    fetchRoles();
  }, []);

  const columns: ProColumns<DataSourceType>[] = [
    {
      title: 'Nhân viên',
      dataIndex: 'title',
      formItemProps: {
        rules: [
          {
            required: true,
            message: 'Trường nhân viên bắt buộc nhập',
          },
        ],
      },
      width: '30%',
    },
    {
      title: 'Chức danh trong dự án',
      key: 'role',
      dataIndex: 'role',
      valueType: 'select',
      renderText: (text, record) => {
        const currRecord = roleOptions.find((item) => item?.code === text);
        return currRecord?.name || 'Chọn chức danh';
      },
      renderFormItem(schema, config, form, action) {
        return <AppSelect options={roleOptions} placeholder="Chọn chức danh" />;
      },
    },
    {
      title: 'Thao tác',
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
      ],
    },
  ];

  return (
    <>
      <Space>
        <Button
          type="primary"
          onClick={() => {
            actionRef.current?.addEditRecord?.({
              id: (Math.random() * 1000000).toFixed(0),
              title: '12121212',
            });
          }}
          icon={<PlusOutlined />}
        >
          Thêm mới
        </Button>
      </Space>
      <EditableProTable<DataSourceType>
        rowKey="id"
        scroll={{
          x: 960,
        }}
        actionRef={actionRef}
        maxLength={5}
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
          onChange: setEditableRowKeys,
          actionRender: (row, config, dom) => [dom.save, dom.cancel],
        }}
      />
    </>
  );
};

export default ProjectInlineTable;

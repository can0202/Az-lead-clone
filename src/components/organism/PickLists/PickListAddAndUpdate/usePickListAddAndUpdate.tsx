import { useSortable } from '@dnd-kit/sortable';
import { Form, Input, InputRef, message } from 'antd';
import { FormInstance } from 'antd/lib';
import React, { useContext, useEffect, useRef, useState } from 'react';
import { useDispatch } from 'react-redux';
import { CSS } from '@dnd-kit/utilities';
import { HolderOutlined, MenuOutlined } from '@ant-design/icons';

import { onGetPickListByCode } from 'redux/actions/PickList';
import AppFormItem from 'components/atoms/AppFormItem';
import AppControlAction from 'components/atoms/AppControlAction';
const EditableContext = React.createContext<FormInstance<any> | null>(null);
interface EditableRowProps {
  children: any;
  index?: number;
  style?: any;
}
const EditableRow: React.FC<EditableRowProps> = ({ children, ...props }) => {
  const [formTable] = Form.useForm();
  const {
    attributes,
    listeners,
    setNodeRef,
    setActivatorNodeRef,
    transform,
    transition,
    isDragging,
  } = useSortable({
    id: props['data-row-key'],
  });
  const style = {
    ...props.style,
    transform: CSS.Transform.toString(
      transform && {
        ...transform,
        scaleY: 1,
      },
    ),
    transition,
    ...(isDragging
      ? {
          position: 'relative',
          zIndex: 9999,
        }
      : {}),
  };
  return (
    <Form form={formTable} component={false}>
      <EditableContext.Provider value={formTable}>
        <tr {...props} ref={setNodeRef} style={style} {...attributes}>
          {React.Children.map(children, (child) => {
            if (child.key === 'sort') {
              return React.cloneElement(child, {
                children: (
                  <div
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      gap: '5px',
                    }}
                  >
                    <HolderOutlined
                      ref={setActivatorNodeRef}
                      style={{
                        touchAction: 'none',
                        cursor: 'move',
                      }}
                      {...listeners}
                    />
                    <span>{child?.props?.record?.index}</span>
                  </div>
                ),
              });
            }
            return child;
          })}
        </tr>
      </EditableContext.Provider>
    </Form>
  );
};

interface EditableCellProps {
  title: React.ReactNode;
  editable: boolean;
  children: React.ReactNode;
  dataIndex: keyof any;
  record: any;
  handleSave: (record: any) => void;
}

const EditableCell: React.FC<EditableCellProps> = ({
  title,
  editable,
  children,
  dataIndex,
  record,
  handleSave,
  ...restProps
}) => {
  const [editing, setEditing] = useState(false);
  const inputRef = useRef<InputRef>(null);
  const form = useContext(EditableContext)!;

  useEffect(() => {
    if (editing) {
      inputRef.current!.focus();
    }
  }, [editing]);

  const toggleEdit = () => {
    setEditing(!editing);
    form.setFieldsValue({ [dataIndex]: record[dataIndex] });
  };

  const save = async () => {
    const values = await form.validateFields();
    toggleEdit();
    handleSave({ ...record, ...values });
  };

  let childNode = children;
  if (editable) {
    childNode = editing ? (
      <AppFormItem style={{ margin: 0 }} name={dataIndex}>
        <Input
          ref={inputRef}
          onPressEnter={save}
          onBlur={save}
          placeholder="Nhập giá trị..."
          maxLength={255}
        />
      </AppFormItem>
    ) : (
      <div className="editable-cell-value-wrap" onClick={toggleEdit}>
        {children?.[1] ? (
          children
        ) : (
          <span style={{ color: '#bdbdbd' }}>Nhập giá trị</span>
        )}
      </div>
    );
  }
  return <td {...restProps}>{childNode}</td>;
};

const usePickListAddAndUpdate = (
  form: FormInstance,
  record: any,
  dataSource: any,
  setDataSource: (data: any) => void,
) => {
  const dispatch = useDispatch();
  const [loading, setLoading] = useState(false);
  const setFocus = () => {
    const lastTr: any = document?.getElementsByClassName('ant-modal-body')[0];
    lastTr?.scrollTo({
      left: 0,
      top: document.body.scrollHeight,
      behavior: 'smooth',
    });
  };
  const handleAdd = () => {
    const hasEmptyData = dataSource?.some((item: any) => !item?.name);
    if (hasEmptyData) {
      message.error('Vui lòng nhập đủ thông tin của hàng hiện tại');
      return;
    }
    const newData = {
      id: 1,
      key: 1,
      index: 1,
      name: '',
    };
    const newDataSource = dataSource?.map((item) => ({
      ...item,
      id: item?.id + 1,
      key: item?.key + 1,
      index: item?.index + 1,
    }));
    setDataSource([newData, ...newDataSource]);
    setFocus();
  };

  const handleDelete = (key: any) => {
    let newData = dataSource.filter((item: any) => item.key !== key);
    newData = newData.map((item, index) => {
      return {
        ...item,
        id: index + 1,
        key: index + 1,
        index: index + 1,
      };
    });
    setDataSource(newData);
    message.success('Xóa thành công!');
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

  const columns: any = [
    {
      title: 'STT',
      dataIndex: 'index',
      key: 'sort',
      width: 60,
      align: 'center',
      render: (_: any, record: any, index: any) => index + 1,
    },
    {
      title: 'Giá trị',
      dataIndex: 'name',
      width: 'auto',
      editable: true,
    },
    {
      title: 'Thao tác',
      dataIndex: 'action',
      width: 100,
      fixed: 'right',
      align: 'center',
      render: (_, record) =>
        dataSource?.length >= 1 ? (
          <a onClick={() => handleDelete(record.key)}>
            <AppControlAction variant="delete" />
          </a>
        ) : null,
    },
  ];

  useEffect(() => {
    const fetchPickListDetail = async () => {
      const pickLickCode = record?.code;
      if (!pickLickCode) {
        return;
      }
      setLoading(true);
      const res: any = await dispatch(onGetPickListByCode(pickLickCode));
      if (res) {
        const configPickListOptions: Array<any> =
          res?.configPickListOptions ?? [];
        const { name, description } = res;
        await form.setFieldsValue({
          name,
          description,
        });
        const options: Array<any> = configPickListOptions?.map(
          (option: any, index: number) => {
            return {
              ...option,
              id: index + 1,
              index: index + 1,
              value: option.name,
              key: index + 1,
            };
          },
        );
        setDataSource(options);
        setLoading(false);
      }
    };
    fetchPickListDetail();
  }, [record]);

  const editableColumns = columns?.map((col) => {
    if (!col.editable) {
      return col;
    }
    return {
      ...col,
      onCell: (record) => ({
        record,
        editable: col.editable,
        dataIndex: col.dataIndex,
        title: col.title,
        handleSave,
      }),
    };
  });

  const components = {
    body: {
      row: EditableRow,
      cell: EditableCell,
    },
  };
  return {
    loading,
    columns: editableColumns,
    components,
    handleAdd,
    handleSave,
  };
};
export default usePickListAddAndUpdate;

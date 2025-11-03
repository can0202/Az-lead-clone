import { useSortable } from '@dnd-kit/sortable';
import { Form, Input, InputRef } from 'antd';
import { FormInstance } from 'antd/lib';
import React, { useContext, useEffect, useRef, useState } from 'react';
import { CSS } from '@dnd-kit/utilities';
import { HolderOutlined, MenuOutlined } from '@ant-design/icons';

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
  const inputRef = useRef<InputRef | any>(null);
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
      <Form.Item style={{ margin: 0 }} name={'value'}>
        <Input
          onPressEnter={save}
          onBlur={save}
          placeholder="Nhập tên giai đoạn"
          ref={inputRef}
          maxLength={255}
        />
      </Form.Item>
    ) : (
      <div
        className="editable-cell-value-wrap"
        style={{ paddingRight: 24 }}
        onClick={toggleEdit}
      >
        {children?.[1] ? (
          children
        ) : (
          <span style={{ color: '#bdbdbd' }}>Nhập tên giai đoạn</span>
        )}
      </div>
    );
  }

  return <td {...restProps}>{childNode}</td>;
};
export { EditableCell, EditableRow };

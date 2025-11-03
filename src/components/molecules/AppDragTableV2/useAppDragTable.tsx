import { Form, Input, InputRef } from 'antd';
import { FormInstance } from 'antd/lib';
import React, { useContext, useEffect, useRef, useState } from 'react';
import { useSortable } from '@dnd-kit/sortable';
import { CSS } from '@dnd-kit/utilities';

import AppFormItem from 'components/atoms/AppFormItem';

const useAppDragTable = () => {
  const EditableContext = React.createContext<FormInstance<any> | null>(null);
  interface EditableRowProps {
    index: number;
    style?: any;
  }
  const EditableRow: React.FC<EditableRowProps> = ({ index, ...props }) => {
    const [formTable] = Form.useForm();
    const {
      attributes,
      listeners,
      setNodeRef,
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
      cursor: 'move',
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
          <tr
            {...props}
            ref={setNodeRef}
            style={style}
            {...attributes}
            {...listeners}
          />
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
          {children}
        </div>
      );
    }
    return <td {...restProps}>{childNode}</td>;
  };
  const components = {
    body: {
      row: EditableRow,
      cell: EditableCell,
    },
  };
  return {
    components,
  };
};

export default useAppDragTable;

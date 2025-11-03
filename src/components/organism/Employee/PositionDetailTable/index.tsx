import { Form, InputRef, Table } from 'antd';
import React, { useContext, useRef, useState } from 'react';
import { FormInstance } from 'antd/lib';
import { useIntl } from 'react-intl';

import AppTypo from 'components/atoms/AppTypo';
import AppButton from 'components/atoms/AppButton';
import IntlMessages from '@crema/utility/IntlMessages';
import { pageSize } from 'shared/constants/AppConst';
import { onGetDepartments } from 'redux/actions/Departments';
import AppSelectLoadMore from 'components/atoms/AppSelectLoadMore';
import AppTable from 'components/atoms/AppTable';
import { onGetPositions } from 'redux/actions/Position';

import usePositionDetailTable from './useFunc';
interface Item {
  key: string;
  department: string;
  position: string;
}
type EditableTableProps = Parameters<typeof Table>[0];
type ColumnTypes = Exclude<EditableTableProps['columns'], undefined>;
const EditableContext = React.createContext<FormInstance<any> | null>(null);
interface EditableRowProps {
  index: number;
}

const EditableRow: React.FC<EditableRowProps> = ({ index, ...props }) => {
  const [form] = Form.useForm();
  return (
    <Form form={form} component={false}>
      <EditableContext.Provider value={form}>
        <tr {...props} />
      </EditableContext.Provider>
    </Form>
  );
};

interface EditableCellProps {
  index: any;
  title: React.ReactNode;
  editable: boolean;
  children: React.ReactNode;
  dataIndex: keyof Item;
  record: Item;
  handleSave: (record: Item) => void;
}

const EditableCell: React.FC<EditableCellProps> = ({
  index,
  title,
  editable,
  children,
  dataIndex,
  record,
  handleSave,
  ...restProps
}) => {
  const { messages } = useIntl();
  const [editing, setEditing] = useState(false);
  const form = useContext(EditableContext)!;
  const inputRef = useRef<InputRef>(null);
  const [departmentSearch, setDepartmentSearch] = useState({
    page: 1,
    pageSize: pageSize.LOAD_MORE,
    isLoadMore: true,
  });

  const toggleEdit = () => {
    setEditing(!editing);
    form.setFieldsValue({
      [dataIndex]: record[dataIndex] ? record[dataIndex] : undefined,
    });
  };

  const save = async (options: any) => {
    await form.validateFields();
    toggleEdit();
    const newValues = {
      [dataIndex]: options,
    };
    handleSave({ ...record, ...newValues });
  };

  let childNode = children;
  let showRoleHint = false;
  let showDepartmentHint = false;
  if (editable) {
    if (dataIndex == 'position' && !record.position) {
      showRoleHint = true;
    }
    if (dataIndex != 'position' && !record.department) {
      showDepartmentHint = true;
    }
  }

  if (editable) {
    childNode = editing ? (
      <Form.Item style={{ margin: 0 }} name={dataIndex}>
        <AppSelectLoadMore
          onChange={(e, options) => {
            save(options);
          }}
          placement="topLeft"
          onBlur={toggleEdit}
          searchParams={departmentSearch}
          onGetOptions={
            dataIndex == 'position' ? onGetPositions : onGetDepartments
          }
          placeholder={
            dataIndex == 'position'
              ? (messages['common.positionHint'] as string)
              : (messages['common.departmentHint'] as string)
          }
        />
      </Form.Item>
    ) : (
      <div
        className="editable-cell-value-wrap"
        style={{ paddingRight: 24 }}
        onClick={toggleEdit}
      >
        {showRoleHint && (
          <span style={{ color: '#bdbdbd' }}>Chọn chức danh</span>
        )}
        {showDepartmentHint && (
          <span style={{ color: '#bdbdbd' }}>Chọn phòng ban</span>
        )}
        {children}
      </div>
    );
  }

  return <td {...restProps}>{childNode}</td>;
};

type PositionDetailTableProps = {
  form: FormInstance;
  dataSource: Array<any>;
  setDataSource: (dataSource: any) => void;
};
const PositionDetailTable = (props: PositionDetailTableProps) => {
  const { form, dataSource, setDataSource } = props;
  const { columns, handleAddPosition, handleSave } = usePositionDetailTable(
    form,
    dataSource,
    setDataSource,
  );

  const components = {
    body: {
      row: EditableRow,
      cell: EditableCell,
    },
  };

  const columnsTable = columns?.map((col: any, index: any) => {
    // if (!col.editable) {
    //   return col;
    // }
    return {
      ...col,
      onCell: (record: any) => ({
        index,
        record,
        editable: col.editable,
        dataIndex: col.dataIndex,
        title: col.title,
        handleSave,
      }),
    };
  });

  return (
    <AppTable
      columns={columnsTable}
      total={dataSource?.length}
      dataSource={dataSource}
      components={components}
      scroll={{ x: 'max-content', y: 144 }}
      isFullScreen={false}
      leftToolbarAppend={
        <AppTypo variant="h5">
          <IntlMessages id="common.positionDetail" />
        </AppTypo>
      }
      rightToolbarAppend={
        <AppButton
          type="primary"
          onClick={handleAddPosition}
          style={{ width: 70 }}
        >
          <IntlMessages id="common.add" />
        </AppButton>
      }
      showResult={false}
    />
  );
};

export default PositionDetailTable;

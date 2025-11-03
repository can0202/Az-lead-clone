import { Checkbox, Col, Form, InputRef, Row, Table } from 'antd';
import React, { useContext, useRef, useState } from 'react';
import { FormInstance } from 'antd/lib';
import { useIntl } from 'react-intl';

import AppTypo from 'components/atoms/AppTypo';
import AppTable from 'components/atoms/AppTable';

import styles from './style.module.scss';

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
  dataIndex: any;
  record: any;
  handleSave: (record: any, checked: boolean, dataIndex: number) => void;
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

  const toggleEdit = () => {
    setEditing(!editing);
    const checked = record?.checked ? false : true;
    form.setFieldsValue({
      [dataIndex]: checked,
    });
    save({ ...record }, checked);
  };

  const save = async (value: any, checked: boolean) => {
    const newValues = {
      [dataIndex]: value,
    };
    const row = {
      ...record,
      ...newValues,
    };
    handleSave(row, checked, dataIndex);
  };

  let childNode = children;
  if (editable) {
    childNode = editing ? (
      <Form.Item
        style={{ margin: 0 }}
        name={dataIndex}
        valuePropName="checked"
        className={styles.editable_form_item}
      >
        <Checkbox
          onChange={(e) => {
            const checked = e.target.checked;
            form.setFieldsValue({
              [dataIndex]: checked,
            });
            save({ ...record }, checked);
          }}
        >
          {record[`${dataIndex}`]?.label}
        </Checkbox>
      </Form.Item>
    ) : (
      <div className="editable-cell-value-wrap-checkbox" onClick={toggleEdit}>
        {children}
      </div>
    );
  }

  return <td {...restProps}>{childNode}</td>;
};

type MergeCheckboxTableProps = {
  loading: boolean;
  columns: Array<any>;
  dataSource: Array<any>;
  setDataSource: (dataSource: any) => void;
  handleSave: (row: any, checked: boolean, dataIndex: number) => void;
};
const MergeCheckboxTable = (props: MergeCheckboxTableProps) => {
  const { loading, columns, dataSource, setDataSource, handleSave } = props;

  const components = {
    body: {
      row: EditableRow,
      cell: EditableCell,
    },
  };

  const columnsTable = columns?.map((col: any, index: any) => {
    if (!col.editable) {
      return col;
    }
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
    <Row gutter={[16, 0]}>
      <Col xs={24}>
        <Row justify={'space-between'} align={'middle'}>
          <Col xs={24}>
            <AppTypo variant="p-lg-semi">
              Vui lòng chọn thông tin giữ lại
            </AppTypo>
          </Col>
          <Col xs={24}>
            <AppTypo variant="p-sm-reg">
              *Lưu ý: Thông tin chi tiết không chọn Mã khách hàng sẽ bị xóa đi
              khi thực hiện Gộp dữ liệu thành công
            </AppTypo>
          </Col>
        </Row>
      </Col>
      <Col xs={24}>
        <AppTable
          loading={loading}
          columns={columnsTable}
          total={dataSource?.length}
          dataSource={dataSource}
          components={components}
          pagination={false}
          scroll={{ x: 1000, y: 350 }}
        />
      </Col>
    </Row>
  );
};

export default MergeCheckboxTable;

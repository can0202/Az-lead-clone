import { Col, Form, InputRef, Row, Table } from 'antd';
import React, { useContext, useRef, useState } from 'react';
import { FormInstance } from 'antd/lib';
import { useIntl } from 'react-intl';

import AppTypo from 'components/atoms/AppTypo';
import IntlMessages from '@crema/utility/IntlMessages';
import { pageSize } from 'shared/constants/AppConst';
import AppSelectLoadMore from 'components/atoms/AppSelectLoadMore';
import AppTable from 'components/atoms/AppTable';
import { onSearchEmployeesDetail } from 'redux/actions/Employees';
import { EmployeeStatus } from 'shared/constants/AppStatus';
import OptionEmployeeRender from 'components/molecules/OptionEmployeeRender';
import { LeftDepartment } from 'types/models/Employee';
import AppButton from 'components/atoms/AppButton';
import { onGetPositions } from 'redux/actions/Position';
import useViewportHeight from 'hook/useViewportHeight';

import styles from './style.module.scss';
import useStaffInvolvedTable from './useFunc';
interface Item {
  key: string;
  employee: any;
  position: any;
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
  departmentRecord: any;
}

const EditableCell: React.FC<EditableCellProps> = ({
  index,
  title,
  editable,
  children,
  dataIndex,
  record,
  handleSave,
  departmentRecord,
  ...restProps
}) => {
  const { messages } = useIntl();
  const [editing, setEditing] = useState(false);
  const form = useContext(EditableContext)!;
  const inputRef = useRef<InputRef>(null);
  const [employeeSearchParams, setEmployeeSearchParams] = useState({
    page: 1,
    pageSize: pageSize.LOAD_MORE,
    status: [
      EmployeeStatus.ACTIVE,
      EmployeeStatus.ON_LEAVE,
      EmployeeStatus.MATERNITY_LEAVE,
      EmployeeStatus.SUSPENDED,
    ],
    isLoadMore: true,
    departments: departmentRecord?.code,
    isAlphabet: true,
    leftDepartment: LeftDepartment.STILL_WORK,
  });
  const [positionSearchParams, setPositionSearchParams] = useState({
    page: 1,
    pageSize: pageSize.LOAD_MORE,
    isLoadMore: true,
    isAlphabet: true,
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
  let showEmployeeHint = false;

  if (editable) {
    if (dataIndex == 'position' && !record.position) {
      showRoleHint = true;
    }
    if (dataIndex != 'position' && !record.employee) {
      showEmployeeHint = true;
    }
  }
  if (editable) {
    childNode = editing ? (
      <Form.Item style={{ margin: 0 }} name={dataIndex}>
        <AppSelectLoadMore
          placement="topLeft"
          onChange={(e, options) => {
            save(options);
          }}
          onBlur={toggleEdit}
          searchParams={
            dataIndex == 'position'
              ? positionSearchParams
              : employeeSearchParams
          }
          onGetOptions={
            dataIndex == 'position' ? onGetPositions : onSearchEmployeesDetail
          }
          placeholder={
            dataIndex == 'position'
              ? (messages['common.positionHint'] as string)
              : (messages['common.employeeHint'] as string)
          }
          optionRender={
            dataIndex != 'position'
              ? (option) => <OptionEmployeeRender option={option} />
              : undefined
          }
          dropdownStyle={{ width: '100%', maxWidth: 400 }}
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
        {showEmployeeHint && (
          <span style={{ color: '#bdbdbd' }}>Chọn nhân viên</span>
        )}
        {children}
      </div>
    );
  }

  return <td {...restProps}>{childNode}</td>;
};

type EmployeeSelectTableProps = {
  dataSource: Array<any>;
  setDataSource: (dataSource: any) => void;
};
const StaffInvolvedTable = (props: EmployeeSelectTableProps) => {
  const { dataSource, setDataSource } = props;
  const viewPort = useViewportHeight();
  const { columns, handleAddPosition, handleSave } = useStaffInvolvedTable(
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
    <AppTable
      columns={columnsTable}
      total={dataSource?.length}
      dataSource={dataSource}
      components={components}
      isFullScreen={false}
      leftToolbarAppend={
        <AppTypo variant="p-md-med">
          <IntlMessages id="common.informationOfParticipatingPersonnel" />
        </AppTypo>
      }
      rightToolbarAppend={
        <AppButton
          type="primary"
          onClick={handleAddPosition}
          style={{ width: 'auto' }}
        >
          Thêm
        </AppButton>
      }
      showResult={false}
      pagination={false}
      isPagination={false}
      scroll={{ x: 1000, y: `${viewPort - 486}px` }}
      className={styles.staff_involved_table}
    />
  );
};

export default StaffInvolvedTable;

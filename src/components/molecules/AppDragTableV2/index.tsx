import React, { memo } from 'react';

import AppNotFound from 'components/molecules/AppNotFound';
import AppTable from 'components/atoms/AppTable';

import useAppDragTable from './useAppDragTable';
import AppDndContext from '../AppDndContext';

type PropsTypes = {
  loading?: boolean;
  columns: any;
  dataSource: any;
  setDataSource: (dataSource: any) => void;
  handleSave: (row: any) => void;
};

const AppDragTableV2 = (props: PropsTypes) => {
  const { loading, dataSource, setDataSource, columns, handleSave } = props;
  const { components } = useAppDragTable();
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
  return (
    <AppDndContext dataSource={dataSource} setDataSource={setDataSource}>
      <AppTable
        loading={loading}
        style={{ marginTop: 0 }}
        total={dataSource?.length}
        components={components}
        columns={editableColumns}
        dataSource={dataSource}
        pagination={false}
        locale={{
          emptyText: <AppNotFound />,
        }}
        scroll={{ y: 234 }}
      />
    </AppDndContext>
  );
};

export default memo(AppDragTableV2);

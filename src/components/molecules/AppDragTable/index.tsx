import { DndContext } from '@dnd-kit/core';
import { restrictToVerticalAxis } from '@dnd-kit/modifiers';
import {
  SortableContext,
  verticalListSortingStrategy,
} from '@dnd-kit/sortable';
import React, { memo } from 'react';

import AppNotFound from 'components/molecules/AppNotFound';
import AppTable from 'components/atoms/AppTable';

import useAppDragTable from './useAppDragTable';

type PropsTypes = {
  dataSource: any;
  setDataSource: (dataSource: any) => void;
};

const AppDragTable = (props: PropsTypes) => {
  const { dataSource, setDataSource } = props;
  const { sensors, onDragEnd, components, columns } = useAppDragTable(
    dataSource,
    setDataSource,
  );
  return (
    <DndContext
      sensors={sensors}
      modifiers={[restrictToVerticalAxis]}
      onDragEnd={onDragEnd}
    >
      <SortableContext
        items={dataSource?.map((i) => i.key)}
        strategy={verticalListSortingStrategy}
      >
        <AppTable
          style={{ marginTop: 0 }}
          total={dataSource?.length || 0}
          id="app-drag-table"
          bordered={false}
          components={components}
          rowKey="key"
          columns={columns}
          dataSource={dataSource}
          pagination={false}
          locale={{
            emptyText: <AppNotFound />,
          }}
          scroll={{ y: 234 }}
        />
      </SortableContext>
    </DndContext>
  );
};

export default memo(AppDragTable);

import { DndContext } from '@dnd-kit/core';
import { restrictToVerticalAxis } from '@dnd-kit/modifiers';
import {
  SortableContext,
  arrayMove,
  useSortable,
  verticalListSortingStrategy,
} from '@dnd-kit/sortable';
import React, { memo } from 'react';
import { MenuOutlined } from '@ant-design/icons';
import { CSS } from '@dnd-kit/utilities';

import AppTable from 'components/atoms/AppTable';

import styles from './styles.module.scss';

const Row = ({ children, ...props }) => {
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
    <tr {...props} ref={setNodeRef} style={style} {...attributes}>
      {React.Children.map(children, (child) => {
        if (child.key === 'sort') {
          return React.cloneElement(child, {
            children: (
              <MenuOutlined
                ref={setActivatorNodeRef}
                style={{
                  touchAction: 'none',
                  cursor: 'move',
                }}
                {...listeners}
              />
            ),
          });
        }
        return child;
      })}
    </tr>
  );
};

type PropsTypes = {
  dataSource: any;
  setDataSource: (dataSource: any) => void;
  columns: Array<any>;
  selectedRows?: Array<any>;
  handleSelectChange?: (
    selectedRowKeys: React.Key[],
    selectedRows?: any,
  ) => void;
};

const AppSortableTable = (props: PropsTypes) => {
  const {
    dataSource,
    setDataSource,
    columns,
    selectedRows,
    handleSelectChange,
  } = props;
  const onDragEnd = ({ active, over }) => {
    if (active.id !== over?.id) {
      setDataSource((prev) => {
        const overItem = prev.find((i) => i?.key === over?.id);
        if (!overItem?.isSortable) return prev;
        const activeIndex = prev.findIndex((i) => i?.key === active?.id);
        const overIndex = prev.findIndex((i) => i?.key === over?.id);
        const newArr: Array<any> = [];
        const arrayMoveResult = arrayMove(prev, activeIndex, overIndex);
        arrayMoveResult.forEach((item: any, index) => {
          newArr.push({ ...item, index: index + 1 });
        });
        return newArr;
      });
    }
  };
  return (
    <div className={styles.app_sortable_table_wrapper}>
      <DndContext
        // sensors={sensors}
        modifiers={[restrictToVerticalAxis]}
        onDragEnd={onDragEnd}
      >
        <SortableContext
          items={dataSource?.map((i) => i.key)}
          strategy={verticalListSortingStrategy}
        >
          <AppTable
            style={{ marginTop: '0' }}
            total={dataSource.length}
            id="app-drag-table"
            bordered={false}
            components={{
              body: {
                row: Row,
              },
            }}
            rowKey="key"
            selectionType="checkbox"
            columns={columns}
            dataSource={dataSource}
            pagination={false}
            locale={{
              emptyText: <></>,
            }}
            isPagination={false}
            scroll={{ y: 220 }}
            defaultSelectedRows={selectedRows}
            selectedRowKeys={selectedRows?.map((i) => i.key)}
            handleSelectChange={handleSelectChange}
            title={null}
          />
        </SortableContext>
      </DndContext>
    </div>
  );
};

export default memo(AppSortableTable);

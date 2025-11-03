import { DndContext } from '@dnd-kit/core';
import { restrictToVerticalAxis } from '@dnd-kit/modifiers';
import {
  SortableContext,
  arrayMove,
  useSortable,
  verticalListSortingStrategy,
} from '@dnd-kit/sortable';
import React from 'react';
import { HolderOutlined, MenuOutlined } from '@ant-design/icons';
import { CSS } from '@dnd-kit/utilities';

import useAppDndContext from './useAppDndContext';

export const DndRow = ({ children, ...props }) => {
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
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  gap: '5px',
                  cursor: child?.props?.record?.isInvisible
                    ? 'not-allowed'
                    : 'pointer',
                  pointerEvents: child?.props?.record?.isInvisible
                    ? 'none'
                    : 'auto',
                  opacity: child?.props?.record?.isInvisible ? 0.3 : 1,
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
  );
};
type Props = {
  dataSource: any;
  setDataSource: any;
  children: any;
};
const AppDndContext = (props: Props) => {
  const { dataSource, setDataSource, children } = props;
  const { sensors, onDragEnd } = useAppDndContext(setDataSource);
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
        {children}
      </SortableContext>
    </DndContext>
  );
};

export default AppDndContext;

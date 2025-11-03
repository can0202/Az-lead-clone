import { PointerSensor, useSensor, useSensors } from '@dnd-kit/core';
import { arrayMove } from '@dnd-kit/sortable';

const useAppDndContext = (setDataSource: (dataSource: any) => void) => {
  const sensors = useSensors(
    useSensor(PointerSensor, {
      activationConstraint: {
        distance: 1,
      },
    }),
  );
  const onDragEnd = ({ active, over }) => {
    if (active.id !== over?.id) {
      setDataSource((prev) => {
        const overItem = prev.find((i) => i?.key === over?.id);
        if (overItem?.disabled) return prev;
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
  return {
    sensors,
    onDragEnd,
  };
};

export default useAppDndContext;

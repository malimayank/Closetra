'use client';

import {
  DndContext,
  KeyboardSensor,
  PointerSensor,
  closestCenter,
  useSensor,
  useSensors,
  type DragEndEvent
} from '@dnd-kit/core';
import {
  SortableContext,
  arrayMove,
  sortableKeyboardCoordinates,
  verticalListSortingStrategy,
  useSortable
} from '@dnd-kit/sortable';
import { CSS } from '@dnd-kit/utilities';
import { useState } from 'react';
import { Card } from '@veloura/ui';

type BoardItem = { id: string; label: string };

const SortableItem = ({ item }: { item: BoardItem }) => {
  const { attributes, listeners, setNodeRef, transform, transition } = useSortable({ id: item.id });
  return (
    <div
      ref={setNodeRef}
      style={{ transform: CSS.Transform.toString(transform), transition }}
      {...attributes}
      {...listeners}
      className="cursor-grab rounded border px-3 py-2 active:cursor-grabbing"
    >
      {item.label}
    </div>
  );
};

export const OutfitBoard = () => {
  const [items, setItems] = useState<BoardItem[]>([
    { id: 'top', label: 'Silk Top' },
    { id: 'bottom', label: 'Tailored Trousers' },
    { id: 'shoe', label: 'Leather Loafers' }
  ]);

  const sensors = useSensors(
    useSensor(PointerSensor),
    useSensor(KeyboardSensor, {
      coordinateGetter: sortableKeyboardCoordinates
    })
  );

  const onDragEnd = (event: DragEndEvent) => {
    const { active, over } = event;
    if (!over || active.id === over.id) {
      return;
    }
    const oldIndex = items.findIndex((item) => item.id === active.id);
    const newIndex = items.findIndex((item) => item.id === over.id);
    setItems((current) => arrayMove(current, oldIndex, newIndex));
  };

  return (
    <Card className="space-y-3">
      <h2 className="text-lg font-semibold">Outfit board</h2>
      <DndContext sensors={sensors} collisionDetection={closestCenter} onDragEnd={onDragEnd}>
        <SortableContext items={items} strategy={verticalListSortingStrategy}>
          <div className="space-y-2" role="list" aria-label="Outfit board items">
            {items.map((item) => (
              <SortableItem key={item.id} item={item} />
            ))}
          </div>
        </SortableContext>
      </DndContext>
    </Card>
  );
};

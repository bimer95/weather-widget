let draggedItemIndex: number | null = null;

export function setDraggedIndex(index: number | null) {
  draggedItemIndex = index;
}

export function getDraggedIndex(): number | null {
  return draggedItemIndex;
}


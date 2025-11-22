<template>
  <div
    class="city-list-item"
    :class="{ 'dragging': isDragging, 'drag-over': isDragOver }"
    draggable="true"
    @dragstart="handleDragStart"
    @dragend="handleDragEnd"
    @dragover.prevent="handleDragOver"
    @dragenter.prevent="handleDragEnter"
    @dragleave="handleDragLeave"
    @drop.prevent="handleDrop"
  >
    <div class="drag-handle">
      <img :src="iconPath('handle.svg')" alt="Drag handle" class="handle-icon" />
    </div>

    <div class="city-name">{{ city.name }}, {{ city.country }}</div>

    <button class="delete-btn" @click.stop="$emit('delete')" type="button">
      <img :src="iconPath('trash.svg')" alt="Delete" class="trash-icon" />
    </button>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue';
import { CityConfig } from '../store/weatherStore';
import { setDraggedIndex, getDraggedIndex } from '../utils/dragState';

function iconPath(name: string): string {
  const basePath = (window as any).__WEATHER_WIDGET_BASE_PATH__ || './';
  return `${basePath}${name}`;
}

const props = defineProps<{
  city: CityConfig;
  index: number;
}>();

const emit = defineEmits<{
  delete: [];
  drop: [fromIndex: number, toIndex: number];
}>();

const isDragging = ref(false);
const isDragOver = ref(false);

function handleDragStart(e: Event) {
  const dragEvent = e as DragEvent;
  isDragging.value = true;
  setDraggedIndex(props.index);
  
  if (dragEvent.dataTransfer) {
    dragEvent.dataTransfer.effectAllowed = 'move';
    dragEvent.dataTransfer.setData('text/plain', props.index.toString());
  }
}

function handleDragEnd() {
  isDragging.value = false;
  isDragOver.value = false;
  setDraggedIndex(null);
}

function handleDragEnter(e: Event) {
  const dragEvent = e as DragEvent;
  const draggedIndex = getDraggedIndex();
  if (draggedIndex === null || draggedIndex === props.index) {
    return;
  }
  
  dragEvent.preventDefault();
  isDragOver.value = true;
  
  if (dragEvent.dataTransfer) {
    dragEvent.dataTransfer.dropEffect = 'move';
  }
}

function handleDragOver(e: Event) {
  const dragEvent = e as DragEvent;
  const draggedIndex = getDraggedIndex();
  if (draggedIndex === null || draggedIndex === props.index) {
    if (dragEvent.dataTransfer) {
      dragEvent.dataTransfer.dropEffect = 'none';
    }
    return;
  }
  
  dragEvent.preventDefault();
  isDragOver.value = true;
  
  if (dragEvent.dataTransfer) {
    dragEvent.dataTransfer.dropEffect = 'move';
  }
}

function handleDragLeave(e: Event) {
  const dragEvent = e as DragEvent;
  const rect = (dragEvent.currentTarget as HTMLElement).getBoundingClientRect();
  const x = dragEvent.clientX;
  const y = dragEvent.clientY;
  
  if (x < rect.left || x > rect.right || y < rect.top || y > rect.bottom) {
    isDragOver.value = false;
  }
}

function handleDrop(e: Event) {
  const dragEvent = e as DragEvent;
  dragEvent.preventDefault();
  dragEvent.stopPropagation();
  
  isDragOver.value = false;

  const draggedIndex = getDraggedIndex();
  const fromIndex = draggedIndex !== null 
    ? draggedIndex 
    : (dragEvent.dataTransfer ? parseInt(dragEvent.dataTransfer.getData('text/plain') || '-1') : -1);
  
  const toIndex = props.index;
    
  if (fromIndex !== -1 && fromIndex !== toIndex) {
    emit('drop', fromIndex, toIndex);
  }

  isDragging.value = false;
  setDraggedIndex(null);
}
</script>

<style scoped lang="scss">
.city-list-item {
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 12px 16px;
  background: #f5f5f5;
  border-radius: 4px;
  margin-bottom: 8px;
  transition: background-color 0.15s ease, opacity 0.15s ease, transform 0.15s ease, box-shadow 0.15s ease;
  border: 2px solid transparent;
  position: relative;

  &:hover:not(.dragging) {
    background: #eeeeee;
  }

  &.dragging {
    opacity: 0.4;
    transform: scale(0.98);
    cursor: grabbing;
  }

  &.drag-over {
    border-color: #0066cc;
    background: #e8f4fd;
    transform: translateY(-2px);
    box-shadow: 0 2px 8px rgba(0, 102, 204, 0.2);
  }

  .drag-handle {
    cursor: grab;
    display: flex;
    align-items: center;
    padding: 4px;
    pointer-events: none;

    .handle-icon {
      width: 20px;
      height: 20px;
      display: block;
    }
  }
  
  &.dragging {
    cursor: grabbing;
  }

  .city-name {
    flex: 1;
    font-size: 14px;
    color: #333;
    font-weight: 400;
  }

  .delete-btn {
    background: none;
    border: none;
    cursor: pointer;
    padding: 4px;
    display: flex;
    align-items: center;
    justify-content: center;
    opacity: 0.6;
    transition: opacity 0.2s;

    &:hover {
      opacity: 1;
    }

    &:active {
      transform: scale(0.95);
    }
    .trash-icon {
        width: 20px;
        height: 20px;
        display: block;
      }
  }
}
</style>



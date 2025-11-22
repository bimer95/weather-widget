<template>
  <div class="settings-view">
    <div class="settings-header">
      <h2 class="settings-title">Settings</h2>
      <button class="close-btn" @click="$emit('close')" type="button">
        <img :src="iconPath('close.svg')" alt="Settings" class="close-icon" />
      </button>
    </div>
    
    <div class="cities-list" v-if="cities.length > 0">
      <city-list-item
        v-for="(city, index) in cities"
        :key="city.id"
        :city="city"
        :index="index"
        @delete="handleDelete(city.id)"
        @drop="handleDrop"
      />
    </div>
    
    <div class="add-location-section">
      <h3 class="add-location-title">Add Location:</h3>
      <div class="add-location-form">
        <input
          v-model="newCityName"
          type="text"
          placeholder="New York"
          class="city-input"
          @keyup.enter="handleAddCity"
          :disabled="isLoading"
        />
        <button 
          class="add-btn" 
          @click="handleAddCity"
          :disabled="isLoading || !newCityName.trim()"
          type="button"
        >
        <img :src="iconPath('add.svg')" alt="Settings" class="add-icon" />
        </button>
      </div>
      <div v-if="error" class="error-message">{{ error }}</div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, computed } from 'vue';
import { weatherStore } from '../store/weatherStore';
import CityListItem from './CityListItem.vue';

function iconPath(name: string): string {
  const basePath = (window as any).__WEATHER_WIDGET_BASE_PATH__ || './';
  return `${basePath}${name}`;
}

const emit = defineEmits<{
  close: [];
}>();

const newCityName = ref('');
const isLoading = computed(() => weatherStore.isLoading);
const error = computed(() => weatherStore.error);
const cities = computed(() => weatherStore.cities);

async function handleAddCity() {
  if (!newCityName.value.trim()) return;
  await weatherStore.addCity(newCityName.value.trim());
    newCityName.value = '';
}

function handleDelete(cityId: string) {
  weatherStore.removeCity(cityId);
}

function handleDrop(fromIndex: number, toIndex: number) {
  weatherStore.reorderCities(fromIndex, toIndex);
}
</script>

<style scoped lang="scss">
.settings-view {
  background: white;
  border-radius: 8px;
  padding: 24px;
  font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Oxygen, Ubuntu, Cantarell, sans-serif;
}

.settings-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 24px;
  
  .settings-title {
    font-size: 20px;
    font-weight: 600;
    color: #1a1a1a;
    margin: 0;
  }
  
  .close-btn {
    background: none;
    border: none;
    cursor: pointer;
    padding: 4px;
    display: flex;
    align-items: center;
    justify-content: center;
    opacity: 0.7;
    transition: opacity 0.2s;
    
    &:hover {
      opacity: 1;
    }
    .close-icon {
        width: 20px;
        height: 20px;
        display: block;
      }
  }
}

.cities-list {
  margin-bottom: 24px;
}

.add-location-section {
  .add-location-title {
    font-size: 16px;
    font-weight: 600;
    color: #1a1a1a;
    margin: 0 0 12px 0;
  }
  
  .add-location-form {
    display: flex;
    gap: 8px;
    align-items: center;
    
    .city-input {
      flex: 1;
      padding: 10px 12px;
      border: 1px solid #0066cc;
      border-radius: 4px;
      font-size: 14px;
      font-family: inherit;
      outline: none;
      transition: border-color 0.2s;
      
      &:focus {
        border-color: #0052a3;
      }
      
      &:disabled {
        opacity: 0.6;
        cursor: not-allowed;
      }
    }
    
    .add-btn {
      background: #0066cc;
      border: none;
      color: white;
      width: 40px;
      height: 40px;
      border-radius: 4px;
      cursor: pointer;
      display: flex;
      align-items: center;
      justify-content: center;
      transition: background-color 0.2s;
      
      &:hover:not(:disabled) {
        background: #0052a3;
      }
      
      &:disabled {
        opacity: 0.5;
        cursor: not-allowed;
      }
      .add-icon {
        width: 15px;
        height: 15px;
        display: block;
      }
    }
  }
  
  .error-message {
    margin-top: 8px;
    color: #d32f2f;
    font-size: 13px;
  }
}
</style>


<template>
  <div class="weather-widget">
    <div v-if="!weatherStore.isSettingsOpen" class="weather-view">
      <div class="widget-header">
        <div class="header-spacer"></div>
        <button class="settings-btn" @click="weatherStore.toggleSettings()" type="button">
          <img :src="iconPath('settings.svg')" alt="Settings" class="settings-icon" />
        </button>
      </div>

      <div v-if="weatherStore.cities.length === 0" class="empty-state">
        <p>No cities added yet. Open settings to add a city.</p>
      </div>

      <div v-else class="cities-container">
        <template v-for="city in weatherStore.cities" :key="city.id">
          <weather-card
            v-if="city.weather"
            :weather="city.weather"
          ></weather-card>
        </template>
      </div>

      <div v-if="weatherStore.isLoading" class="loading-overlay">
        <div class="loading-spinner"></div>
      </div>
    </div>

    <settings-view v-else @close="weatherStore.toggleSettings()" />
  </div>
</template>

<script setup lang="ts">
import { onMounted } from 'vue';
import { weatherStore } from '../store/weatherStore';
import WeatherCard from './WeatherCard.vue';
import SettingsView from './SettingsView.vue';

function iconPath(name: string): string {
  const basePath = (window as any).__WEATHER_WIDGET_BASE_PATH__ || './';
  return `${basePath}${name}`;
}

onMounted(async () => {
  if (weatherStore.isEmpty()) {
    try {
      const position = await getCurrentPosition();
      await weatherStore.addCityByCoordinates(position.coords.latitude, position.coords.longitude);
    } catch (error: any) {
      try {
        await weatherStore.addCity('London');
      } catch (defaultError) {
        console.error('Default error', defaultError);
      }
    }
  } else {
    await weatherStore.loadWeatherForAllCities();
  }
});

function getCurrentPosition(): Promise<GeolocationPosition> {
  return new Promise((resolve, reject) => {
    if (!navigator.geolocation) {
      reject(new Error('Geolocation is not supported'));
      return;
    }

    const options: PositionOptions = {
      enableHighAccuracy: false,
      timeout: 10000,
      maximumAge: 300000
    };

    navigator.geolocation.getCurrentPosition(
      resolve,
      reject,
      options
    );
  });
}
</script>

<style scoped lang="scss">
.weather-widget {
  width: 100%;
  max-width: 600px;
  margin: 0 auto;
  font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Oxygen, Ubuntu, Cantarell, sans-serif;
  background: white;
  border-radius: 8px;
  padding: 20px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
}

.weather-view {
  position: relative;

  .widget-header {
    display: flex;
    justify-content: flex-end;
    margin-bottom: 16px;

    .header-spacer {
      flex: 1;
    }

    .settings-btn {
      background: none;
      border: none;
      cursor: pointer;
      padding: 8px;
      display: flex;
      align-items: center;
      justify-content: center;
      opacity: 0.7;
      transition: opacity 0.2s;
      border-radius: 4px;

      &:hover {
        opacity: 1;
        background: rgba(0, 0, 0, 0.05);
      }

      .settings-icon {
        width: 20px;
        height: 20px;
        display: block;
      }
    }
  }

  .empty-state {
    text-align: center;
    padding: 40px 20px;
    color: #666;
    font-size: 14px;
  }

  .cities-container {
    display: flex;
    flex-direction: column;
  }

  .loading-overlay {
    position: absolute;
    top: 0;
    left: 0;
    right: 0;
    bottom: 0;
    background: rgba(255, 255, 255, 0.8);
    display: flex;
    align-items: center;
    justify-content: center;
    z-index: 10;

    .loading-spinner {
      width: 40px;
      height: 40px;
      border: 3px solid #f3f3f3;
      border-top: 3px solid #0066cc;
      border-radius: 50%;
      animation: spin 1s linear infinite;
    }
  }
}

@keyframes spin {
  0% { transform: rotate(0deg); }
  100% { transform: rotate(360deg); }
}
</style>

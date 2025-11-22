<template>
  <div class="weather-card" v-if="weather">
    <div class="card-header">
      <div class="location">{{ weather.city }}, {{ weather.country }}</div>
    </div>
    
    <div class="card-body">
      <div class="weather-icon-container">
        <img 
          :src="`https://openweathermap.org/img/wn/${weather.icon}@2x.png`" 
          :alt="weather.description"
          class="weather-icon"
        />
        <div class="temperature">{{ weather.temperature }}°C</div>
      </div>
      
      <div class="weather-description">
        Feels like {{ weather.feelsLike }}°C. {{ capitalize(weather.description) }}. Light breeze.
      </div>
      
      <div class="weather-details">
        <div class="detail-row">
          <span class="wind-icon">↗</span>
          <span>{{ weather.windSpeed.toFixed(1) }}m/s {{ weather.windDirection }}</span>
          <span class="pressure-icon">✓</span>
          <span>{{ weather.pressure }}hPa</span>
        </div>
        <div class="detail-row">
          <span>Humidity: {{ weather.humidity }}%</span>
          <span>Dew point: {{ weather.dewPoint }}°C</span>
        </div>
        <div class="detail-row">
          <span>Visibility: {{ weather.visibility.toFixed(1) }}km</span>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { WeatherData } from '../services/weatherApi';

defineProps<{
  weather: WeatherData;
}>();

function capitalize(str: string): string {
  return str.charAt(0).toUpperCase() + str.slice(1);
}
</script>

<style scoped lang="scss">
.weather-card {
  background: white;
  padding: 20px;
  margin-bottom: 0;
  font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Oxygen, Ubuntu, Cantarell, sans-serif;
  color: #333;
  border-bottom: 1px solid #e0e0e0;
  
  &:last-child {
    border-bottom: none;
  }
}

.card-header {
  margin-bottom: 16px;
  
  .location {
    font-size: 16px;
    font-weight: 600;
    color: #333;
  }
}

.card-body {
  .weather-icon-container {
    display: flex;
    align-items: center;
    gap: 12px;
    margin-bottom: 12px;
    
    .weather-icon {
      width: 64px;
      height: 64px;
    }
    
    .temperature {
      font-size: 36px;
      font-weight: 400;
      color: #1a1a1a;
    }
  }
  
  .weather-description {
    font-size: 14px;
    color: #666;
    margin-bottom: 16px;
    line-height: 1.5;
  }
  
  .weather-details {
    font-size: 13px;
    color: #666;
    
    .detail-row {
      display: flex;
      align-items: center;
      gap: 16px;
      margin-bottom: 8px;
      
      .wind-icon {
        font-size: 14px;
        color: #666;
        margin-right: 4px;
        display: inline-block;
      }
      
      .pressure-icon {
        font-size: 12px;
        color: #666;
        margin-left: 8px;
        margin-right: 4px;
        display: inline-block;
      }
    }
  }
}
</style>


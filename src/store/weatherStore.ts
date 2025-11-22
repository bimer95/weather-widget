import { reactive } from 'vue';
import { WeatherData, weatherApi } from '../services/weatherApi';

export interface CityConfig {
  id: string;
  name: string;
  country: string;
  weather?: WeatherData;
}

interface WeatherState {
  cities: CityConfig[];
  isLoading: boolean;
  isSettingsOpen: boolean;
  error: string | null;
}

const STORAGE_KEY = 'weather-widget-config';

class WeatherStore {
  private state: WeatherState = reactive({
    cities: [],
    isLoading: false,
    isSettingsOpen: false,
    error: null
  });

  constructor() {
    this.loadFromStorage();
  }

  loadFromStorage(): void {
    try {
      const stored = localStorage.getItem(STORAGE_KEY);
      if (stored) {
        const config = JSON.parse(stored);
        this.state.cities = config.cities || [];
      }
    } catch (error) {
      console.error('Failed to load config from storage:', error);
    }
  }

  private saveToStorage(): void {
    try {
      const config = {
        cities: this.state.cities.map(city => ({
          id: city.id,
          name: city.name,
          country: city.country
        }))
      };
      localStorage.setItem(STORAGE_KEY, JSON.stringify(config));
    } catch (error) {
      console.error('Failed to save config to storage:', error);
    }
  }

  async addCity(cityName: string): Promise<void> {
    try {
      this.state.isLoading = true;
      this.state.error = null;

      const weatherData = await weatherApi.getWeatherByCity(cityName);
      
      const exists = this.state.cities.some(
        c => c.name.toLowerCase() === weatherData.city.toLowerCase() &&
             c.country === weatherData.country
      );

      if (exists) {
        throw new Error(`City "${weatherData.city}, ${weatherData.country}" already exists`);
      }

      const newCity: CityConfig = {
        id: `${Date.now()}-${Math.random()}`,
        name: weatherData.city,
        country: weatherData.country,
        weather: weatherData
      };

      this.state.cities.push(newCity);
      this.saveToStorage();
    } catch (error: any) {
      this.state.error = error.message || 'Failed to add city';
      throw error;
    } finally {
      this.state.isLoading = false;
    }
  }

  removeCity(cityId: string): void {
    const index = this.state.cities.findIndex(c => c.id === cityId);
    if (index !== -1) {
      this.state.cities.splice(index, 1);
      this.saveToStorage();
    }
  }

  reorderCities(startIndex: number, endIndex: number): void {
    if (startIndex === endIndex) {
      return;
    }
    
    const newCities = [...this.state.cities];
    const [removed] = newCities.splice(startIndex, 1);
    newCities.splice(endIndex, 0, removed);
    
    this.state.cities.splice(0, this.state.cities.length, ...newCities);
    this.saveToStorage();
  }

  async loadWeatherForAllCities(): Promise<void> {
    if (this.state.cities.length === 0) return;

    this.state.isLoading = true;
    this.state.error = null;

    try {
      const promises = this.state.cities.map(async (city) => {
        try {
          const weatherData = await weatherApi.getWeatherByCity(`${city.name},${city.country}`);
          city.weather = weatherData;
        } catch (error) {
          console.error(`Failed to load weather for ${city.name}:`, error);
        }
      });

      await Promise.all(promises);
    } catch (error: any) {
      this.state.error = error.message || 'Failed to load weather';
    } finally {
      this.state.isLoading = false;
    }
  }

  async addCityByCoordinates(lat: number, lon: number): Promise<void> {
    try {
      this.state.isLoading = true;
      this.state.error = null;

      const weatherData = await weatherApi.getWeatherByCoordinates(lat, lon);
      
      const exists = this.state.cities.some(
        c => c.name.toLowerCase() === weatherData.city.toLowerCase() &&
             c.country === weatherData.country
      );

      if (exists) {
        const city = this.state.cities.find(
          c => c.name.toLowerCase() === weatherData.city.toLowerCase() &&
               c.country === weatherData.country
        );
        if (city) {
          city.weather = weatherData;
        }
        return;
      }

      const newCity: CityConfig = {
        id: `${Date.now()}-${Math.random()}`,
        name: weatherData.city,
        country: weatherData.country,
        weather: weatherData
      };

      this.state.cities.push(newCity);
      this.saveToStorage();
    } catch (error: any) {
      this.state.error = error.message || 'Failed to add city by location';
      throw error;
    } finally {
      this.state.isLoading = false;
    }
  }

  toggleSettings(): void {
    this.state.isSettingsOpen = !this.state.isSettingsOpen;
  }

  isEmpty(): boolean {
    return this.state.cities.length === 0;
  }

  get cities() {
    return this.state.cities;
  }

  get isLoading() {
    return this.state.isLoading;
  }

  get isSettingsOpen() {
    return this.state.isSettingsOpen;
  }

  get error() {
    return this.state.error;
  }
}

export const weatherStore = new WeatherStore();


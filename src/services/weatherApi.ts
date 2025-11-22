import axios from 'axios';

export interface WeatherData {
  city: string;
  country: string;
  temperature: number;
  feelsLike: number;
  description: string;
  icon: string;
  windSpeed: number;
  windDirection: string;
  pressure: number;
  humidity: number;
  dewPoint: number;
  visibility: number;
}

const API_KEY = '929edfb5694f56ef5c804a558c0ccb9c';
const BASE_URL = 'https://api.openweathermap.org/data/2.5';

export class WeatherApiService {
  private apiKey: string;

  constructor(apiKey: string = API_KEY) {
    this.apiKey = apiKey;
  }

  async getWeatherByCity(city: string): Promise<WeatherData> {
    console.log('getWeatherByCity', city);
    try {
      const response = await axios.get(`${BASE_URL}/weather`, {
        params: {
          q: city,
          appid: this.apiKey,
          units: 'metric',
          lang: 'en'
        }
      });

      return this.transformWeatherData(response.data);
    } catch (error: any) {
      if (error.response?.status === 404) {
        throw new Error(`City "${city}" not found`);
      }
      throw new Error(`Failed to fetch weather: ${error.message}`);
    }
  }

  async getWeatherByCoordinates(lat: number, lon: number): Promise<WeatherData> {
    try {
      const response = await axios.get(`${BASE_URL}/weather`, {
        params: {
          lat,
          lon,
          appid: this.apiKey,
          units: 'metric',
          lang: 'en'
        }
      });

      return this.transformWeatherData(response.data);
    } catch (error: any) {
      throw new Error(`Failed to fetch weather: ${error.message}`);
    }
  }
  
  private transformWeatherData(data: any): WeatherData {
    const windDir = this.getWindDirection(data.wind.deg);
    const dewPoint = this.calculateDewPoint(data.main.temp, data.main.humidity);

    return {
      city: data.name,
      country: data.sys.country,
      temperature: Math.round(data.main.temp),
      feelsLike: Math.round(data.main.feels_like),
      description: data.weather[0].description,
      icon: data.weather[0].icon,
      windSpeed: data.wind.speed,
      windDirection: windDir,
      pressure: data.main.pressure,
      humidity: data.main.humidity,
      dewPoint: Math.round(dewPoint),
      visibility: (data.visibility / 1000) || 10
    };
  }

  private getWindDirection(degrees: number): string {
    const directions = ['N', 'NNE', 'NE', 'ENE', 'E', 'ESE', 'SE', 'SSE', 'S', 'SSW', 'SW', 'WSW', 'W', 'WNW', 'NW', 'NNW'];
    const index = Math.round(degrees / 22.5) % 16;
    return directions[index];
  }

  private calculateDewPoint(temp: number, humidity: number): number {
    const a = 17.27;
    const b = 237.7;
    const alpha = ((a * temp) / (b + temp)) + Math.log(humidity / 100.0);
    return (b * alpha) / (a - alpha);
  }
}

export const weatherApi = new WeatherApiService();


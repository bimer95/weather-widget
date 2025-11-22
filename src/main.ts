import { createApp } from 'vue';
import WeatherWidget from './components/WeatherWidget.vue';

function getBasePath(): string {
  const script = document.currentScript as HTMLScriptElement | null;
  if (script && script.src) {
    const url = new URL(script.src);
    return url.pathname.substring(0, url.pathname.lastIndexOf('/') + 1);
  }
  return './';
}

const basePath = getBasePath();
(window as any).__WEATHER_WIDGET_BASE_PATH__ = basePath;

function mountAll() {
  document.querySelectorAll('weather-widget').forEach((el) => {
    createApp(WeatherWidget).mount(el);
  });
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', mountAll);
} else {
  mountAll();
}

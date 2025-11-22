# Weather Widget

A weather widget built with Vue.js 3 and TypeScript that can be embedded on any HTML page.

## Installation and Setup

### 1. Install Dependencies

```bash
npm install
```

### 2. Get API Key

1. Sign up at [OpenWeatherMap](https://openweathermap.org/api)
2. Get a free API key

### 3. Configure API Key

Open the file `src/services/weatherApi.ts` and replace the `API_KEY` value:

```typescript
const API_KEY = 'your_api_key_here';
```

## Development

Start the dev server:

```bash
npm run dev
```

The widget will be available at `http://localhost:8080`

## Build

Build the project for production:

```bash
npm run build
```

The result will be in the `dist/weather-widget.js` folder

## Usage

### Embedding the Widget

Embed the widget on any HTML page:

```html
<!DOCTYPE html>
<html>
<head>
    <title>Weather Widget Demo</title>
</head>
<body>
    <weather-widget></weather-widget>
    <script type="text/javascript" src="weather-widget.js"></script>
</body>
</html>
```

### Features

1. **Automatic Location Detection**
   - On first launch, the widget automatically detects your location
   - If geolocation is unavailable, the default city London is added

2. **City Management**
   - Click the settings icon (gear) in the top right corner
   - Add a new city through the input field
   - Delete a city by clicking the trash icon
   - Drag a city by the handle on the left to change the order

3. **Data Persistence**
   - All changes are automatically saved to LocalStorage
   - Your settings are restored the next time you open the widget

## Project Structure

```
src/
  components/
    WeatherWidget.vue      # Main widget component
    WeatherCard.vue        # City card with weather
    SettingsView.vue       # Settings screen
    CityListItem.vue       # City list item with drag & drop
  services/
    weatherApi.ts          # Service for OpenWeather API
  store/
    weatherStore.ts        # Application state management
  utils/
    dragState.ts           # Global state for drag & drop
  main.ts                  # Entry point, widget mounting
```

## Technologies

- **Vue.js 3** - Framework for building user interfaces
- **TypeScript** - Typed JavaScript
- **SCSS** - CSS preprocessor
- **Webpack** - Module bundler
- **Axios** - HTTP client for API requests

## Scripts

- `npm run dev` - Start dev server
- `npm run build` - Build project for production

## Requirements

- Node.js >= 18.12.0
- npm >= 9.0.0

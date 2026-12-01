import { getWeatherByCity } from '../../adapters/weather-api.js';

export const findWeatherUseCase = {
  async execute(city) {
    const weather = await getWeatherByCity(city);
    if (!weather) return null;

    const place = [weather.location.name, weather.location.country].filter(Boolean).join(', ');

    return `${place}: ${weather.description}. Temperature ${weather.temperature}°C ` +
      `(feels like ${weather.feelsLike}°C), humidity ${weather.humidity}%, ` +
      `wind ${weather.windSpeed} km/h.`;
  }
};

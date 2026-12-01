import { WEATHER_API_TOKEN } from '../../token.mjs';

const WEATHER_URL = 'https://api.weatherapi.com/v1/current.json';

export async function getWeatherByCity(city) {
  const params = new URLSearchParams({ key: WEATHER_API_TOKEN, q: city, aqi: 'no' });
  const response = await fetch(`${WEATHER_URL}?${params}`);
  const data = await response.json();

  if (!response.ok) {
    if (response.status === 400) return null;
    throw new Error(data.error?.message ?? 'Weather lookup failed');
  }

  return {
    location: { name: data.location.name, country: data.location.country },
    temperature: data.current.temp_c,
    feelsLike: data.current.feelslike_c,
    humidity: data.current.humidity,
    windSpeed: data.current.wind_kph,
    description: data.current.condition.text
  };
}

export const weatherPresenter = {
  weatherSuccess({ location, current }) {
    return `🌤 ${location.name}, ${location.country} (${location.localtime})\n${current.condition.text}, ${current.temp_c}°C (ощущается как ${current.feelslike_c}°C)\nВетер ${current.wind_kph} км/ч, влажность ${current.humidity}%`;
  },

  invalidWeatherRequest() {
    return "🤔 Не указан город.\nФормат: /weather <город>\nНапример: /weather Минск";
  },

  weatherCityNotFound({ city }) {
    return `❌ Не нашёл город «${city}».\nФормат: /weather <город>\nНапример: /weather Минск`;
  },

  weatherUnavailable() {
    return "⚠️ Сервис погоды сейчас недоступен, попробуй позже.";
  },

  weatherInvalidResponse() {
    return "⚠️ Сервис погоды вернул некорректные данные, попробуй позже.";
  },
};
export const startBotPresenter = {
  started({ firstName }) {
    const greeting = firstName
      ? `👋 Привет, ${firstName}! Я умею конвертировать валюты и показывать погоду.`
      : "👋 Привет! Я умею конвертировать валюты и показывать погоду.";

    return `${greeting}\nПопробуй, например:\n/convert 100 USD EUR\n/weather Минск`;
  },
};
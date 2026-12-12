export const startBotPresenter = {
  started({ firstName }) {
    const greeting = firstName
      ? `👋 Привет, ${firstName}! Я умею конвертировать валюты, показывать погоду, шутить и присылать фото собак.`
      : "👋 Привет! Я умею конвертировать валюты, показывать погоду, шутить и присылать фото собак.";

    return `${greeting}\nПопробуй, например:\n/convert 100 USD EUR\n/weather Минск\n/joke programming\n/dog`;
  },
};
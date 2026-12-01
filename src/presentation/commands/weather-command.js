import { findWeatherUseCase } from '../../application/usecases/find-weather-use-case.js';
import { sendMessage } from '../../adapters/telegram-api.js';

export async function handleWeather(chatId, args) {
  const city = args.trim();
  if (!city) {
    await sendMessage(chatId, 'Specify a city: /weather London');
    return;
  }

  try {
    const report = await findWeatherUseCase.execute(city);
    await sendMessage(chatId, report ?? `City "${city}" was not found.`);
  } catch (error) {
    console.error(error);
    await sendMessage(chatId, 'Could not retrieve weather right now.');
  }
}

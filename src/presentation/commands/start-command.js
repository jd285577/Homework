import { sendMessage } from '../../adapters/telegram-api.js';

export async function handleStart(chatId) {
  await sendMessage(
    chatId,
    'Добро пожаловать в бот!\n\nДоступные команды:\n/weather <город> — узнать погоду в городе\n/convert <сумма> <валюта> — перевести сумму в доллары США'
  );
}

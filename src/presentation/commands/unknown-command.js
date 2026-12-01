import { sendMessage } from '../../adapters/telegram-api.js';

export async function handleUnknown(chatId) {
  await sendMessage(chatId, 'Use /weather London or /convert 100 EUR.');
}

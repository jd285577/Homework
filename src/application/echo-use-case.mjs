import { telegramApiBotClient } from "../adapters/telegram-api--bot-clients.mjs";

export const echoMessageUseCase = {
  execute: async ({ chatId, text }) =>
    telegramApiBotClient.sendMessage({ chatId, text }),
};

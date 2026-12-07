import { telegramApiBotClient } from "../adapters/telegram-api--bot-clients.mjs";
import { startBotPresenter } from "../presentation/start-bot-presenter.mjs";

export const startBotUseCase = {
  execute: async ({ chatId, firstName }) => telegramApiBotClient.sendMessage({
    chatId,
    text: startBotPresenter.started({ firstName }),
  }),
};

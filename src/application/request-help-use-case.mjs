import { telegramApiBotClient } from "../adapters/telegram-api--bot-clients.mjs";
import { requestHelpPresenter } from "../presentation/request-help-presenter.mjs";

export const requestHelpUseCase = {
  execute: async ({ chatId }) => telegramApiBotClient.sendMessage({
    chatId,
    text: requestHelpPresenter.helpRequested(),
  }),
};

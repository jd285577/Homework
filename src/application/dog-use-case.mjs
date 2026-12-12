import { telegramApiBotClient } from "../adapters/telegram-api--bot-clients.mjs";
import { dogApiClient } from "../adapters/dog-api-client.mjs";
import { dogPresenter } from "../presentation/dog-presenter.mjs";

export const getDogUseCase = {
  execute: async ({ chatId }) => {
    let result;
    try {
      result = await dogApiClient.getRandomDogImage();
    } catch {
      result = { type: "unavailable" };
    }

    if (result.type !== "success") {
      return telegramApiBotClient.sendMessage({
        chatId,
        text: dogPresenter.dogUnavailable(),
      });
    }

    let sendResult;
    try {
      sendResult = await telegramApiBotClient.sendPhoto({
        chatId,
        photoUrl: result.imageUrl,
      });
    } catch {
      sendResult = { ok: false };
    }

    if (!sendResult.ok) {
      return telegramApiBotClient.sendMessage({
        chatId,
        text: dogPresenter.photoSendFailed(),
      });
    }

    return sendResult;
  },
};

import { telegramApiBotClient } from "../adapters/telegram-api--bot-clients.mjs";
import { frankfurterApiClient } from "../adapters/frankfurter-api-client.mjs";
import { convertCurrencyPresenter } from "../presentation/convert-currency-presenter.mjs";

export const convertCurrencyUseCase = {
  execute: async ({ chatId, amountText, base, quote, parameterCount }) => {
    const normalizedBase = typeof base === "string" ? base.toUpperCase() : undefined;
    const normalizedQuote = typeof quote === "string" ? quote.toUpperCase() : undefined;

    if (
      parameterCount !== 3 ||
      !/^\d+(?:[.,]\d+)?$/.test(amountText || "") ||
      !/^[A-Z]{3}$/.test(normalizedBase || "") ||
      !/^[A-Z]{3}$/.test(normalizedQuote || "")
    ) {
      return telegramApiBotClient.sendMessage({
        chatId,
        text: convertCurrencyPresenter.invalidRequest(),
      });
    }

    const amount = Number(amountText.replace(",", "."));
    if (!Number.isFinite(amount) || amount <= 0) {
      return telegramApiBotClient.sendMessage({
        chatId,
        text: convertCurrencyPresenter.invalidRequest(),
      });
    }

    let rateResult;
    try {
      if (normalizedBase === normalizedQuote) {
        rateResult = { type: "success", date: new Date().toISOString().slice(0, 10), rate: 1 };
      } else {
        rateResult = await frankfurterApiClient.getRate(normalizedBase, normalizedQuote);
      }
    } catch {
      rateResult = { type: "unavailable" };
    }

    if (rateResult.type === "unknown_currency") {
      return telegramApiBotClient.sendMessage({
        chatId,
        text: convertCurrencyPresenter.unknownCurrency({
          currency: rateResult.unknownCurrency || normalizedQuote,
        }),
      });
    }

    if (rateResult.type === "invalid_response") {
      return telegramApiBotClient.sendMessage({
        chatId,
        text: convertCurrencyPresenter.currencyInvalidResponse(),
      });
    }

    if (rateResult.type !== "success") {
      return telegramApiBotClient.sendMessage({
        chatId,
        text: convertCurrencyPresenter.currencyUnavailable(),
      });
    }

    return telegramApiBotClient.sendMessage({
      chatId,
      text: convertCurrencyPresenter.converted({
        amount,
        base: normalizedBase,
        quote: normalizedQuote,
        converted: amount * rateResult.rate,
        date: rateResult.date,
        rate: rateResult.rate,
      }),
    });
  },
};

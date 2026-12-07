export const convertCurrencyPresenter = {
  converted({ amount, base, quote, converted, date, rate }) {
    const formatNumber = (value) => new Intl.NumberFormat("en-US", {
      maximumFractionDigits: 4,
      useGrouping: true,
    }).format(value);

    return `💱 ${formatNumber(amount)} ${base} = ${formatNumber(converted)} ${quote}\nКурс на ${date}: 1 ${base} = ${formatNumber(rate)} ${quote}`;
  },

  invalidRequest() {
    return "🤔 Не понял запрос.\nФормат: /convert <сумма> <из валюты> <в валюту>\nНапример: /convert 100 USD EUR";
  },

  unknownCurrency({ currency }) {
    return `❌ Не знаю такую валюту (${currency}).\nФормат: /convert <сумма> <из валюты> <в валюту>\nНапример: /convert 100 USD EUR`;
  },

  currencyUnavailable() {
    return "⚠️ Сервис курсов сейчас недоступен, попробуй позже.";
  },

  currencyInvalidResponse() {
    return "⚠️ Сервис курсов вернул некорректные данные, попробуй позже.";
  },
};
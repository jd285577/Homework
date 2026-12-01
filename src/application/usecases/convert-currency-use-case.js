import { convertCurrencyToUsd } from '../../adapters/currency-api.js';

export const convertCurrencyUseCase = {
  async execute(amount, currency) {
    const parsedAmount = Number(amount);
    if (!Number.isFinite(parsedAmount)) {
      return 'Amount must be a valid number: /convert 100 EUR';
    }
    if (parsedAmount < 0) {
      return 'Amount must not be negative: /convert 100 EUR';
    }

    const normalizedCurrency = currency.trim().toUpperCase();
    if (!/^[A-Z]{3}$/.test(normalizedCurrency)) {
      return 'Currency must contain exactly 3 Latin letters: /convert 100 EUR';
    }

    const conversion = await convertCurrencyToUsd(parsedAmount, normalizedCurrency);
    if (!conversion) return null;

    return `${parsedAmount} ${normalizedCurrency} = ${conversion.amountUsd.toFixed(2)} USD`;
  }
};

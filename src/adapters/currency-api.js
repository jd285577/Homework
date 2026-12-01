const FRANKFURTER_URL = 'https://api.frankfurter.dev/v1/latest';

export async function convertCurrencyToUsd(amount, currency) {
  const params = new URLSearchParams({ base: currency, symbols: 'USD' });
  const response = await fetch(`${FRANKFURTER_URL}?${params}`);
  const data = await response.json();

  if (!response.ok) {
    if (response.status === 404) {
      throw new Error(`Currency "${currency}" is not supported by the exchange rate provider.`);
    }
    throw new Error(data.message ?? 'Currency exchange lookup failed');
  }

  if (currency === 'USD') {
    return { amountUsd: amount, rate: 1, date: data.date };
  }

  const rate = data.rates?.USD;
  if (!rate) return null;

  return { amountUsd: amount * rate, rate, date: data.date };
}

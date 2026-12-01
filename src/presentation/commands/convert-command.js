import { convertCurrencyUseCase } from '../../application/usecases/convert-currency-use-case.js';
import { sendMessage } from '../../adapters/telegram-api.js';

export async function handleConvert(chatId, args) {
  const [amount, currency] = args.trim().split(/\s+/);
  if (!amount || !currency) {
    await sendMessage(chatId, 'Specify amount and currency: /convert 100 EUR');
    return;
  }

  const normalizedCurrency = currency.trim().toUpperCase();
  if (!/^[A-Z]{3}$/.test(normalizedCurrency)) {
    await sendMessage(chatId, 'Currency must contain exactly 3 Latin letters: /convert 100 EUR');
    return;
  }

  try {
    const report = await convertCurrencyUseCase.execute(amount, normalizedCurrency);
    await sendMessage(chatId, report ?? 'Invalid amount or currency.');
  } catch (error) {
    console.error(error);
    await sendMessage(chatId, error instanceof Error ? error.message : 'Could not retrieve the exchange rate right now.');
  }
}

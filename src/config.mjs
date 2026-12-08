export const config = {
  telegramToken: process.env.TELEGRAM_TOKEN?.trim(),
  telegramWebhookSecret: process.env.TELEGRAM_WEBHOOK_SECRET?.trim(),
  weatherApiKey: process.env.WEATHER_API_KEY?.trim(),
  webhookUrl: process.env.WEBHOOK_URL?.trim(),
  port: Number(process.env.PORT),
};

const missingProperties = Object.entries(config)
  .filter(([, value]) => !value)
  .map(([key]) => key);

if (missingProperties.length > 0) {
  throw new Error(
    `Приложение не запущено: отсутствуют значения для свойств: ${missingProperties.join(", ")}`,
  );
}